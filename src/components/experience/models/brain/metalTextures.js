import {
    CanvasTexture,
    RepeatWrapping,
    SRGBColorSpace
} from "three";

export function createMetalTextures() {
    const size = 1024;

    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;

    const ctx = canvas.getContext("2d");

    const image = ctx.createImageData(size, size);

    for (let y = 0; y < size; y++) {
        const grain = Math.random() * 24;

        for (let x = 0; x < size; x++) {
            const index = (y * size + x) * 4;

            const noise = Math.random() * 12;

            const shade = 155 + grain + noise;

            image.data[index] = shade;
            image.data[index + 1] = shade;
            image.data[index + 2] = shade;
            image.data[index + 3] = 255;
        }
    }

    ctx.putImageData(image, 0, 0);

    // Fine manufacturing scratches

    for (let i = 0; i < 1800; i++) {
        const x = Math.random() * size;
        const y = Math.random() * size;

        ctx.strokeStyle = `rgba(255,255,255,${
            Math.random() * 0.09
        })`;

        ctx.lineWidth = 0.5;

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.random() * 160, y);
        ctx.stroke();
    }

    const metalMap = new CanvasTexture(canvas);

    metalMap.colorSpace = SRGBColorSpace;
    metalMap.wrapS = RepeatWrapping;
    metalMap.wrapT = RepeatWrapping;
    metalMap.anisotropy = 4;

    const bumpMap = new CanvasTexture(canvas);

    bumpMap.wrapS = RepeatWrapping;
    bumpMap.wrapT = RepeatWrapping;

    return {
        metalMap,
        bumpMap
    };
}