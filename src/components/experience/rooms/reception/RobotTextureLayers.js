import { CanvasTexture, SRGBColorSpace } from "three";

const leftArm = [
  [0, 49],
  [19, 48.5],
  [23.5, 54],
  [23.5, 62],
  [25, 71],
  [29.4, 78],
  [32, 86],
  [33, 90],
  [0, 91]
];

const rightArm = [
  [84, 48.5],
  [100, 49],
  [100, 91],
  [70, 90],
  [70.7, 86],
  [73.6, 78],
  [77, 71],
  [78.5, 61],
  [78.5, 53]
];

function drawPolygon(ctx, points, width, height) {
  ctx.beginPath();

  points.forEach(([x, y], index) => {
    const px = (x / 100) * width;
    const py = (y / 100) * height;

    if (index === 0) {
      ctx.moveTo(px, py);
    } else {
      ctx.lineTo(px, py);
    }
  });

  ctx.closePath();
}

export function createRobotLayers(image) {
  function createLayer(type) {
    const canvas = document.createElement("canvas");

    canvas.width = image.width;
    canvas.height = image.height;

    const ctx = canvas.getContext("2d");

    ctx.drawImage(image, 0, 0);

    if (type === "body") {
      ctx.globalCompositeOperation = "destination-out";

      [leftArm, rightArm].forEach((points) => {
        drawPolygon(
          ctx,
          points,
          canvas.width,
          canvas.height
        );

        ctx.fill();
      });
    } else {
      ctx.globalCompositeOperation = "destination-in";

      drawPolygon(
        ctx,
        type === "left" ? leftArm : rightArm,
        canvas.width,
        canvas.height
      );

      ctx.fill();
    }

    const texture = new CanvasTexture(canvas);

    texture.colorSpace = SRGBColorSpace;

    return texture;
  }

  return {
    body: createLayer("body"),
    left: createLayer("left"),
    right: createLayer("right")
  };
}