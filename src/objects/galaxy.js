import * as THREE from "three";

export function createGalaxy() {

    const galaxy = new THREE.Group();

    const stars = 20000;

    const geometry = new THREE.BufferGeometry();

    const positions = new Float32Array(stars * 3);

    for (let i = 0; i < stars; i++) {

        const radius = Math.random() * 120;

        const branch = (i % 5) * (Math.PI * 2 / 5);

        const spin = radius * 0.15;

        const randomX = (Math.random() - 0.5) * 2;
        const randomY = (Math.random() - 0.5) * 2;
        const randomZ = (Math.random() - 0.5) * 2;

        positions[i * 3] =
            Math.cos(branch + spin) * radius + randomX;

        positions[i * 3 + 1] =
            randomY * 2;

        positions[i * 3 + 2] =
            Math.sin(branch + spin) * radius + randomZ;

    }

    geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
    );

    const material = new THREE.PointsMaterial({
        color: 0xffccee,
        size: 0.07,
        transparent: true
    });

    galaxy.add(
        new THREE.Points(geometry, material)
    );

    return galaxy;

}