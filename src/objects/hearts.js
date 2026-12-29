import * as THREE from "three";

function createHeartGeometry() {
    const shape = new THREE.Shape();

    shape.moveTo(0, 0.85);

    shape.bezierCurveTo(
        0,
        1.2,
        -0.55,
        1.5,
        -0.95,
        1.15
    );

    shape.bezierCurveTo(
        -1.45,
        0.72,
        -1.2,
        0.05,
        -0.78,
        -0.38
    );

    shape.bezierCurveTo(
        -0.45,
        -0.72,
        -0.15,
        -0.98,
        0,
        -1.18
    );

    shape.bezierCurveTo(
        0.15,
        -0.98,
        0.45,
        -0.72,
        0.78,
        -0.38
    );

    shape.bezierCurveTo(
        1.2,
        0.05,
        1.45,
        0.72,
        0.95,
        1.15
    );

    shape.bezierCurveTo(
        0.55,
        1.5,
        0,
        1.2,
        0,
        0.85
    );

    const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: 0.55,
        bevelEnabled: true,
        bevelSegments: 5,
        steps: 1,
        bevelSize: 0.09,
        bevelThickness: 0.08,
        curveSegments: 32
    });

    geometry.center();

    return geometry;
}

export function createHearts() {
    const group = new THREE.Group();

    const geometry = createHeartGeometry();

    const colors = [
        0xff3f88,
        0xff70b7,
        0xff9bd1,
        0xc86bff,
        0xffd4ec
    ];

    const heartAmount = 24;

    for (let i = 0; i < heartAmount; i++) {
        const color = colors[i % colors.length];

        const material = new THREE.MeshStandardMaterial({
            color,
            emissive: color,
            emissiveIntensity: 0.55,
            roughness: 0.28,
            metalness: 0.12
        });

        const heart = new THREE.Mesh(
            geometry,
            material
        );

        const angle =
            (i / heartAmount) *
            Math.PI *
            2;

        const radius =
            4.3 +
            Math.random() *
            2.5;

        const baseY =
            (Math.random() - 0.5) *
            4;

        heart.position.set(
            Math.cos(angle) * radius,
            baseY,
            Math.sin(angle) * radius
        );

        const scale =
            0.07 +
            Math.random() *
            0.07;

        heart.scale.setScalar(scale);

        heart.rotation.set(
            Math.random() * 0.5,
            Math.random() * Math.PI * 2,
            Math.random() * 0.35
        );

        heart.userData = {
            orbitAngle: angle,
            orbitRadius: radius,
            orbitSpeed:
                0.001 +
                Math.random() *
                0.0013,
            baseY,
            floatOffset:
                Math.random() *
                Math.PI *
                2
        };

        group.add(heart);
    }

    group.name = "Hearts";

    return group;
}