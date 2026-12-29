import { CanvasTexture, SRGBColorSpace } from "three";

const canvas = document.createElement("canvas");

canvas.width = 1024;
canvas.height = 592;

const ctx = canvas.getContext("2d");

const gradient = ctx.createLinearGradient(
    0, 0, 1024, 592
);

gradient.addColorStop(0, "#12304d");
gradient.addColorStop(1, "#080f20");

ctx.fillStyle = gradient;
ctx.fillRect(0, 0, 1024, 592);

ctx.textAlign = "center";

ctx.fillStyle = "#67e8f9";
ctx.font = "bold 32px Arial";
ctx.fillText("XYLO4AI", 512, 75);

ctx.font = "24px Arial";
ctx.fillText(
    "Practical AI for growing businesses",
    512,
    130
);

ctx.fillStyle = "#ffffff";
ctx.font = "bold 46px Arial";

ctx.fillText(
    "Transforming Businesses",
    512,
    220
);

ctx.fillText(
    "with AI Intelligence",
    512,
    280
);

ctx.fillStyle = "#cbd5e1";
ctx.font = "22px Arial";

ctx.fillText(
    "Install revenue-generating AI inside your business.",
    512,
    310
);

ctx.fillText(
    "More sales, less workload, faster growth, smarter decisions.",
    512,
    338
);

const stats = [
    ["24/7", "AI Operations"],
    ["60%", "Cost Reduction"],
    ["3×", "Faster Growth"]
];

stats.forEach(([value, label], index) => {
    const x = 70 + index * 300;

    ctx.fillStyle = "#183650";
    ctx.fillRect(x, 355, 284, 150);

    ctx.strokeStyle = "#52647e";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, 355, 284, 150);

    ctx.fillStyle = "#67e8f9";
    ctx.font = "bold 48px Arial";
    ctx.fillText(value, x + 142, 420);

    ctx.fillStyle = "#e8f0ff";
    ctx.font = "22px Arial";
    ctx.fillText(label, x + 142, 465);
});

const displayTexture = new CanvasTexture(canvas);

displayTexture.colorSpace = SRGBColorSpace;

export default displayTexture;