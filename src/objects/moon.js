import * as THREE from "three";

import {
    textureLoader
} from "../core/textureLoader.js";

export function createMoon() {
    const moonTexture =
        textureLoader.load(
            "/textures/planets/moon.jpg"
        );

    moonTexture.colorSpace =
        THREE.SRGBColorSpace;

    const geometry =
        new THREE.SphereGeometry(
            0.35,
            48,
            48
        );

    const material =
        new THREE.MeshStandardMaterial({
            map: moonTexture,
            roughness: 1,
            metalness: 0
        });

    const moon =
        new THREE.Mesh(
            geometry,
            material
        );

    moon.position.set(4, 0, 0);

    return moon;
}