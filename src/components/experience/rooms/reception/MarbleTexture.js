import {
  CanvasTexture,
  RepeatWrapping,
  SRGBColorSpace
} from "three";

const canvas = document.createElement("canvas");

canvas.width = 256;
canvas.height = 256;

const ctx = canvas.getContext("2d");

const image = ctx.createImageData(256, 256);

for (let y = 0; y < 256; y++) {
  for (let x = 0; x < 256; x++) {
    const wave = Math.sin(
      x * 0.045 +
      y * 0.025 +
      Math.sin(y * 0.06) * 3
    );

    const vein = Math.pow(Math.abs(wave), 18);

    const index = (y * 256 + x) * 4;

    image.data[index] = 65 + vein * 65;
    image.data[index + 1] = 72 + vein * 65;
    image.data[index + 2] = 85 + vein * 65;
    image.data[index + 3] = 255;
  }
}

ctx.putImageData(image, 0, 0);

const marbleTexture = new CanvasTexture(canvas);

marbleTexture.wrapS = RepeatWrapping;
marbleTexture.wrapT = RepeatWrapping;

marbleTexture.repeat.set(4, 3);
marbleTexture.colorSpace = SRGBColorSpace;

export default marbleTexture;