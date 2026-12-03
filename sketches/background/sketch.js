export default function (p) {
  let x = 0;
  let y = 0;
  const size = 80;
  const space = size * 2;
  const tileSize = 400;

  p.setup = function () {
    p.createCanvas(p.containerWidth || tileSize, p.containerHeight || tileSize);
    p.noStroke();
  };

  p.draw = function () {
    p.background(127, 255, 212);

    for (let a = -tileSize; a < p.width + tileSize; a += space) {
      for (let b = -tileSize; b < p.height + tileSize; b += space) {
        p.fill(42, 170, 138);
        p.rect(x + a, y + b, size, size);
        p.rect(x + a + size, y + b + size, size, size);
      }
    }

    x = x >= tileSize - size ? 0 : x + 1;
    y = y >= tileSize - size ? 0 : y + 0.5;
  };
}
