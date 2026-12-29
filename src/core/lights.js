import * as THREE from "three";

export function createLights(scene) {

    const ambient = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xffffff, 4);
    sun.position.set(15, 8, 10);
    scene.add(sun);

    const hemi = new THREE.HemisphereLight(
        0x88ccff,
        0x111122,
        1
    );

    scene.add(hemi);

}