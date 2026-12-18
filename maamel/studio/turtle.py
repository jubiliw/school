from math import sin, cos, pi, ceil
from _maamel_plot import send

class Turtle:
    sequence = 0
    def __init__(self):
        Turtle.sequence += 1
        self.key = Turtle.sequence
        self.reset()
    def reset(self):
        self.x, self.y, self.angle = 0, 0, 0
        self.down, self.visible = True, True
        self.ink, self.fill, self.width = "black", "black", 1
        self.symbol, self.scale, self.path = "classic", 1, None
        send(["reset", self.key])
        self._cursor()
    def _cursor(self):
        send(["cursor", self.key, self.x, self.y, self.angle, self.symbol, self.scale, self.ink, self.visible])
    def goto(self, x, y):
        if self.down:
            send(["line", self.key, self.x, self.y, x, y, self.ink, self.width])
        self.x, self.y = x, y
        if self.path is not None:
            self.path.append([x, y])
        self._cursor()
    def forward(self, n):
        angle = self.angle * pi / 180
        self.goto(self.x + n * cos(angle), self.y + n * sin(angle))
    def backward(self, n): self.forward(-n)
    def left(self, degrees):
        self.angle = (self.angle + degrees) % 360
        self._cursor()
    def right(self, degrees): self.left(-degrees)
    def penup(self): self.down = False
    def pendown(self): self.down = True
    up = penup
    down_pen = pendown
    fd = forward
    bk = backward
    lt = left
    rt = right
    def pencolor(self, color):
        self.ink = color
        self._cursor()
    def fillcolor(self, color): self.fill = color
    def color(self, pen, fill=None):
        self.pencolor(pen)
        self.fillcolor(fill or pen)
    def pensize(self, n): self.width = n
    def shape(self, name):
        self.symbol = name
        self._cursor()
    def shapesize(self, n):
        self.scale = n
        self._cursor()
    def hideturtle(self):
        self.visible = False
        self._cursor()
    def showturtle(self):
        self.visible = True
        self._cursor()
    def begin_fill(self): self.path = [[self.x, self.y]]
    def end_fill(self):
        if self.path: send(["fill", self.key, self.path, self.fill])
        self.path = None
    def circle(self, radius, extent=360):
        steps = min(180, max(1, int(ceil(abs(extent) / 5))))
        turn = extent / steps * (1 if radius >= 0 else -1)
        length = 2 * radius * sin(turn * pi / 360)
        self.left(turn / 2)
        for i in range(steps):
            self.forward(length)
            self.left(turn)
        self.right(turn / 2)
    def write(self, text, move=False, align="left", font=("Arial", 12)):
        if isinstance(font[0], (int, float)) and isinstance(font[1], str):
            font = (font[1], font[0])
        send(["text", self.key, self.x, self.y, str(text), self.ink, align, font[0], font[1]])
