import {
  CanvasTexture,
  RepeatWrapping,
  SRGBColorSpace
} from "three";

const canvas = document.createElement("canvas");

canvas.width = 256;
canvas.height = 256;

const ctx = canvas.getContext("2d");

ctx.fillStyle = "#343e50";
ctx.fillRect(0, 0, 256, 256);

const gradient = ctx.createLinearGradient(
  0, 0, 256, 256
);

gradient.addColorStop(0, "#465267");
gradient.addColorStop(0.5, "#343e50");
gradient.addColorStop(1, "#293345");

ctx.fillStyle = gradient;
ctx.fillRect(3, 3, 250, 250);

ctx.strokeStyle = "#788396";
ctx.lineWidth = 2;
ctx.strokeRect(3, 3, 250, 250);

const pathwayTileTexture = new CanvasTexture(canvas);

pathwayTileTexture.wrapS = RepeatWrapping;
pathwayTileTexture.wrapT = RepeatWrapping;

pathwayTileTexture.repeat.set(6, 15);

pathwayTileTexture.colorSpace = SRGBColorSpace;

export default pathwayTileTexture;
