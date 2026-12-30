export function shapeBrainGeometry(geometry) {
    const positions = geometry.attributes.position;

    for (let i = 0; i < positions.count; i++) {

        const x = positions.getX(i);
        const y = positions.getY(i);
        const z = positions.getZ(i);

        const contour =
            1 +
            Math.sin(y * 2.8) * 0.045 +
            Math.cos(z * 3.2) * 0.035 +
            Math.sin(x * 4 + z * 2) * 0.025;

        positions.setXYZ(
            i,
            x * contour,
            y * contour,
            z * contour
        );
    }

    positions.needsUpdate = true;

    geometry.computeVertexNormals();

    return geometry;
}