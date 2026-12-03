export default function (p) {
  let x, y, xspeed, yspeed, burts, r, g, b;

  p.preload = function () {
    burts = p.loadImage("/sketches/burts/burts2.png");
  };

  p.setup = function () {
    p.createCanvas(p.containerWidth || p.windowWidth, p.containerHeight || 400);
    x = p.random(p.width);
    y = p.random(p.height);
    xspeed = 2;
    yspeed = 2;
    pickColor();
  };

  p.draw = function () {
    p.background(0);
    p.tint(r, g, b);
    p.image(burts, x, y, 268, 200);

    x += xspeed;
    y += yspeed;

    if (x + 268 >= p.width) { xspeed = -xspeed; x = p.width - 268; pickColor(); }
    else if (x <= 0) { xspeed = -xspeed; x = 0; pickColor(); }

    if (y + 200 >= p.height) { yspeed = -yspeed; y = p.height - 200; pickColor(); }
    else if (y <= 0) { yspeed = -yspeed; y = 0; pickColor(); }
  };

  function pickColor() {
    r = p.random(100, 256);
    g = p.random(100, 256);
    b = p.random(100, 256);
  }
}
