import * as THREE from "three";

function createFlower(color = 0xff72b6) {
    const flower = new THREE.Group();

    const petalGeometry = new THREE.SphereGeometry(
        0.28,
        16,
        16
    );

    const petalMaterial = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.35,
        roughness: 0.55,
        metalness: 0.05
    });

    const petalAmount = 6;

    for (let i = 0; i < petalAmount; i++) {
        const angle =
            (i / petalAmount) *
            Math.PI *
            2;

        const petal = new THREE.Mesh(
            petalGeometry,
            petalMaterial
        );

        petal.scale.set(
            1.25,
            0.65,
            0.35
        );

        petal.position.set(
            Math.cos(angle) * 0.32,
            Math.sin(angle) * 0.32,
            0
        );

        petal.rotation.z = angle;

        flower.add(petal);
    }

    const center = new THREE.Mesh(
        new THREE.SphereGeometry(
            0.17,
            20,
            20
        ),
        new THREE.MeshStandardMaterial({
            color: 0xffe66d,
            emissive: 0xffc83d,
            emissiveIntensity: 0.5,
            roughness: 0.6
        })
    );

    center.position.z = 0.08;

    flower.add(center);

    return flower;
}

export function createFlowers() {
    const group = new THREE.Group();

    const colors = [
        0xff72b6,
        0xff9ed1,
        0xd88cff,
        0xffb7df,
        0xa98cff
    ];

    const flowerAmount = 22;

    for (let i = 0; i < flowerAmount; i++) {
        const flower = createFlower(
            colors[i % colors.length]
        );

        const angle =
            (i / flowerAmount) *
            Math.PI *
            2;

        const radius =
            4.5 +
            Math.random() *
            3;

        const baseY =
            (Math.random() - 0.5) *
            5;

        flower.position.set(
            Math.cos(angle) * radius,
            baseY,
            Math.sin(angle) * radius
        );

        const scale =
            0.18 +
            Math.random() *
            0.14;

        flower.scale.setScalar(scale);

        flower.rotation.set(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
        );

        flower.userData = {
            orbitAngle: angle,
            orbitRadius: radius,
            orbitSpeed:
                0.0005 +
                Math.random() *
                0.001,
            baseY,
            floatOffset:
                Math.random() *
                Math.PI *
                2
        };

        group.add(flower);
    }

    group.name = "Flowers";

    return group;
}