import * as THREE from "three";

function createStarLayer({
    amount,
    distance,
    size,
    color,
    opacity
}) {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(amount * 3);

    for (let i = 0; i < amount; i++) {
        const index = i * 3;

        const radius = distance * (0.35 + Math.random() * 0.65);
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        positions[index] =
            radius * Math.sin(phi) * Math.cos(theta);

        positions[index + 1] =
            radius * Math.cos(phi);

        positions[index + 2] =
            radius * Math.sin(phi) * Math.sin(theta);
    }

    geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
    );

    const material = new THREE.PointsMaterial({
        color,
        size,
        transparent: true,
        opacity,
        depthWrite: false,
        sizeAttenuation: true
    });

    return new THREE.Points(geometry, material);
}

export function createStars() {
    const starsGroup = new THREE.Group();

    const smallStars = createStarLayer({
        amount: 70000,
        distance: 500,
        size: 0.02,
        color: 0xffffff,
        opacity: 0.75
    });

    const mediumStars = createStarLayer({
        amount: 18000,
        distance: 420,
        size: 0.04,
        color: 0xbad8ff,
        opacity: 0.85
    });

    const brightStars = createStarLayer({
        amount: 2500,
        distance: 350,
        size: 0.75,
        color: 0xffd6f3,
        opacity: 1
    });

    starsGroup.add(
        smallStars,
        mediumStars,
        brightStars
    );

    return starsGroup;
}