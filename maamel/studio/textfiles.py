from _maamel_fs import load_text, store_text

class TextFile:
    def __init__(self, name, mode):
        self.name = name
        self.mode = mode
        self.closed = False
        self._text = load_text(name, mode)
        self._pos = len(self._text) if mode == "a" else 0

    def _check(self, reading):
        if self.closed:
            raise ValueError("I/O operation on closed file")
        if (self.mode == "r") != reading:
            raise IOError("File mode does not support this operation")

    def read(self, size=-1):
        self._check(True)
        end = len(self._text) if size < 0 else self._pos + size
        result = self._text[self._pos:end]
        self._pos += len(result)
        return result

    def readline(self, size=-1):
        self._check(True)
        pos = self._text.find("\n", self._pos)
        length = (len(self._text) if pos < 0 else pos + 1) - self._pos
        return self.read(length if size < 0 else min(size, length))

    def readlines(self):
        return list(self)

    def __iter__(self):
        return self

    def __next__(self):
        line = self.readline()
        if not line:
            raise StopIteration
        return line

    def write(self, text):
        self._check(False)
        if not isinstance(text, str):
            raise TypeError("write requires str")
        self._text = store_text(self.name, text)
        self._pos = len(self._text)
        return len(text)

    def writelines(self, lines):
        for line in lines:
            self.write(line)

    def close(self):
        self.closed = True

    def __enter__(self):
        return self

    def __exit__(self, kind, value, trace):
        self.close()

def open(file, mode="r", encoding=None):
    mode = mode.replace("t", "")
    if mode not in ("r", "w", "a"):
        raise ValueError("Use r, w or a for text files")
    return TextFile(file, mode)
