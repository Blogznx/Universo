import * as THREE from "three";

export function createParticleRing() {
    const particleCount = 30000;

    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const innerRadius = 2.2;
    const outerRadius = 3.4;

const pink = new THREE.Color(0xff1493);
const blue = new THREE.Color(0x4db8ff);
const white = new THREE.Color(0xffffff);

    for (let i = 0; i < particleCount; i++) {
        const index = i * 3;

        const angle = Math.random() * Math.PI * 2;
        const radius =
            innerRadius +
            Math.random() * (outerRadius - innerRadius);

        positions[index] = Math.cos(angle) * radius;
        positions[index + 1] = (Math.random() - 0.5) * 0.1;
        positions[index + 2] = Math.sin(angle) * radius;

        const random = Math.random();
        let color;

        if (random < 0.45) {
            color = pink;
        } else if (random < 0.8) {
            color = blue;
        } else {
            color = white;
        }

        colors[index] = color.r;
        colors[index + 1] = color.g;
        colors[index + 2] = color.b;
    }

    geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
    );

    geometry.setAttribute(
        "color",
        new THREE.BufferAttribute(colors, 3)
    );

    const material = new THREE.PointsMaterial({
        size: 0.015,
        vertexColors: true,
        transparent: true,
        opacity: 1.0,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    const ring = new THREE.Points(geometry, material);

    ring.rotation.x = Math.PI * 0.38;
    ring.rotation.z = Math.PI * 0.08;

    return ring;
}