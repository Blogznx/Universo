import * as THREE from "three";

import {
    textureLoader
} from "../core/textureLoader.js";

export function createPlanet() {
    const dayTexture = textureLoader.load(
        "/textures/planets/earth_day.jpg"
    );

    const normalTexture = textureLoader.load(
        "/textures/planets/earth_normal.jpg"
    );

    const specularTexture = textureLoader.load(
        "/textures/planets/earth_specular.jpg"
    );

    dayTexture.colorSpace =
        THREE.SRGBColorSpace;

    const geometry =
        new THREE.SphereGeometry(
            1.5,
            64,
            64
        );

    const material =
        new THREE.MeshStandardMaterial({
            map: dayTexture,
            normalMap: normalTexture,
            roughnessMap: specularTexture,
            roughness: 0.85,
            metalness: 0
        });

    return new THREE.Mesh(
        geometry,
        material
    );
}