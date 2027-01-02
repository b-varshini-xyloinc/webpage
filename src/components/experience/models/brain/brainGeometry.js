export function shapeBrainGeometry(geometry) {
    const positions = geometry.attributes.position;

    for (let i = 0; i < positions.count; i++) {

        const x = positions.getX(i);
        const y = positions.getY(i);
        const z = positions.getZ(i);

        // Natural curved brain folds

        const foldA = Math.sin(
            y * 5.5 +
            Math.sin(z * 3.2) * 1.4 +
            x * 1.2
        );

        const foldB = Math.sin(
            z * 6.2 +
            Math.cos(y * 3.5) * 1.5
        );

        const foldC = Math.cos(
            x * 5 +
            y * 2.5 +
            z * 1.8
        );

        // Physical surface depth

        const contour =
            1 +
            foldA * 0.045 +
            foldB * 0.035 +
            foldC * 0.025;

        // Natural brain proportions

        const lowerShape =
            y < 0
                ? 1 - Math.abs(y) * 0.045
                : 1;

        const shapedX =
            x * contour * lowerShape;

        const shapedY =
            y * contour * 0.94;

        const shapedZ =
            z * contour * 1.08;

        positions.setXYZ(
            i,
            shapedX,
            shapedY,
            shapedZ
        );
    }

    positions.needsUpdate = true;

    geometry.computeVertexNormals();
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();

    return geometry;
}