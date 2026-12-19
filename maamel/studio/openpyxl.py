# Value-oriented subset used for the school workbook activities.
from _maamel_book import read_books, store_book

def _column(n):
    label = ''
    while n:
        n, digit = divmod(n - 1, 26)
        label = chr(65 + digit) + label
    return label

def _indices(addr):
    col = 0
    i = 0
    while i < len(addr) and 'A' <= addr[i] <= 'Z':
        col = col * 26 + ord(addr[i]) - 64
        i += 1
    if not col or not addr[i:].isdigit():
        raise ValueError('Invalid cell')
    return int(addr[i:]), col

class Cell:
    def __init__(self, sheet, row, column):
        self._sheet = sheet
        self.row = row
        self.column = column
        self.coordinate = _column(column) + str(row)
    @property
    def value(self):
        return self._sheet._cells.get(self.coordinate)
    @value.setter
    def value(self, v):
        if v is not None and not isinstance(v,(str,int,float,bool)):
            raise ValueError('Unsupported cell value')
        self._sheet._cells[self.coordinate] = v

class Worksheet:
    def __init__(self, title, cells):
        self.title = title
        self._cells = cells
    def cell(self, row, column, value=None):
        if not (1 <= row <= 100000 and 1 <= column <= 16384):
            raise ValueError('Invalid cell')
        c = Cell(self,row,column)
        if value is not None:
            c.value = value
        return c
    def __getitem__(self,key):
        if isinstance(key,slice):
            start, end = key.start, key.stop
        elif ':' in key:
            start, end = key.split(':')
        else:
            r,c = _indices(key.upper())
            return self.cell(r,c)
        r,c = _indices(start.upper())
        er,ec = _indices(end.upper())
        return tuple(self.iter_rows(r,er,c,ec))
    @property
    def max_row(self):
        return max([1]+[_indices(k)[0] for k in self._cells])
    @property
    def max_column(self):
        return max([1]+[_indices(k)[1] for k in self._cells])
    def iter_rows(self,min_row=1,max_row=None,min_col=1,max_col=None,values_only=False):
        er = self.max_row if max_row is None else max_row
        ec = self.max_column if max_col is None else max_col
        if (er-min_row+1)*(ec-min_col+1)>20000:
            raise ValueError('Range too large')
        return iter([tuple(self.cell(r,c).value if values_only else self.cell(r,c) for c in range(min_col,ec+1)) for r in range(min_row,er+1)])
    def iter_cols(self,min_col=1,max_col=None,min_row=1,max_row=None,values_only=False):
        rows = self.iter_rows(min_row,max_row,min_col,max_col,values_only)
        return zip(*rows)

class Workbook:
    def __init__(self, sheets=None):
        self._sheets = [Worksheet(n,c) for n,c in (sheets or [['Sheet',{}]])]
    @property
    def sheetnames(self):
        return [s.title for s in self._sheets]
    @property
    def active(self):
        return self._sheets[0]
    def __getitem__(self,name):
        for sheet in self._sheets:
            if sheet.title == name:
                return sheet
        raise KeyError(name)
    def save(self,filename):
        store_book(filename,[[s.title,s._cells] for s in self._sheets])

def load_workbook(filename):
    return Workbook(read_books()[filename])
