import * as THREE from "three";

function createNebulaLayer({
    amount,
    radius,
    spread,
    color,
    size,
    opacity,
    position
}) {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(amount * 3);

    for (let i = 0; i < amount; i++) {
        const index = i * 3;

        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * radius;

        positions[index] =
            Math.cos(angle) * distance +
            (Math.random() - 0.5) * spread;

        positions[index + 1] =
            (Math.random() - 0.5) * spread;

        positions[index + 2] =
            Math.sin(angle) * distance +
            (Math.random() - 0.5) * spread;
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
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true
    });

    const layer = new THREE.Points(geometry, material);

    layer.position.set(
        position.x,
        position.y,
        position.z
    );

    return layer;
}

export function createNebulas() {
    const group = new THREE.Group();

    const pinkNebula = createNebulaLayer({
        amount: 3500,
        radius: 16,
        spread: 10,
        color: 0xff4fa3,
        size: 0.05,
        opacity: 0.22,
        position: {
            x: -16,
            y: 5,
            z: -28
        }
    });

    const purpleNebula = createNebulaLayer({
        amount: 3500,
        radius: 18,
        spread: 12,
        color: 0x9b5cff,
        size: 0.07,
        opacity: 0.2,
        position: {
            x: 18,
            y: -4,
            z: -32
        }
    });

    const blueNebula = createNebulaLayer({
        amount: 3000,
        radius: 14,
        spread: 9,
        color: 0x4da6ff,
        size: 0.06,
        opacity: 0.18,
        position: {
            x: 4,
            y: 12,
            z: -38
        }
    });

    group.add(
        pinkNebula,
        purpleNebula,
        blueNebula
    );

    group.name = "Nebulas";

    return group;
}