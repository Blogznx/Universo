import * as THREE from "three";

import {
    textureLoader
} from "../core/textureLoader.js";

export function createClouds() {
    const cloudsTexture =
        textureLoader.load(
            "/textures/planets/earth_clouds.png"
        );

    cloudsTexture.colorSpace =
        THREE.SRGBColorSpace;

    const geometry =
        new THREE.SphereGeometry(
            1.52,
            64,
            64
        );

    const material =
        new THREE.MeshStandardMaterial({
            map: cloudsTexture,
            transparent: true,
            opacity: 0.6,
            depthWrite: false
        });

    return new THREE.Mesh(
        geometry,
        material
    );
}