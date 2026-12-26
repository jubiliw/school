from _maamel_tk import send

_click_callback = None

class _Pointer:
    def __init__(self, x, y):
        self.x = x
        self.y = y

def _dispatch(x, y):
    if _click_callback:
        _click_callback(_Pointer(x, y))

class Tk:
    def __init__(self):
        self.caption = ''
    def title(self, caption):
        self.caption = str(caption)
        send(['title', self.caption])
    def mainloop(self):
        pass

class Canvas:
    def __init__(self, master=None, width=400, height=300, bg='white', background=None):
        self.settings = [int(width), int(height), background or bg]
        self.items = []
        self.visible = False

    def pack(self):
        self.visible = True
        send(['canvas'] + self.settings)
        for item in self.items:
            send(item)

    def _draw(self, kind, coords, options):
        points = []
        for value in coords:
            if isinstance(value, (list, tuple)):
                points.extend(value)
            else:
                points.append(value)
        if len(points) % 2 or len(points) < 4 or len(points) > 256:
            raise ValueError('Invalid coordinates')
        if kind in ('rectangle', 'oval') and len(points) != 4:
            raise ValueError('Expected two corners')
        if kind == 'polygon' and len(points) < 6:
            raise ValueError('Expected at least three vertices')
        if len(self.items) >= 600:
            raise ValueError('Canvas item limit')
        fill = options.get('fill', 'black' if kind in ('line', 'polygon') else '')
        item = [kind, points, fill, options.get('outline', '' if kind == 'polygon' else 'black'), options.get('width', 1), options.get('dash', [])]
        self.items.append(item)
        if self.visible:
            send(item)
        return len(self.items)

    def bind(self, event, callback):
        global _click_callback
        if event not in ('<Button-1>', '<ButtonPress-1>', '<Button>'):
            raise ValueError('Use a left-click event')
        _click_callback = callback
        send(['bind', 'click'])

    def create_line(self, *coords, **options):
        return self._draw('line', coords, options)
    def create_rectangle(self, *coords, **options):
        return self._draw('rectangle', coords, options)
    def create_oval(self, *coords, **options):
        return self._draw('oval', coords, options)
    def create_polygon(self, *coords, **options):
        return self._draw('polygon', coords, options)

def mainloop():
    pass
