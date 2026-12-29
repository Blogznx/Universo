import * as THREE from "three";

import { EffectComposer } from
    "three/examples/jsm/postprocessing/EffectComposer.js";

import { RenderPass } from
    "three/examples/jsm/postprocessing/RenderPass.js";

import { UnrealBloomPass } from
    "three/examples/jsm/postprocessing/UnrealBloomPass.js";

export function createBloom(renderer, scene, camera) {

    const composer = new EffectComposer(renderer);

    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);

    const bloomPass = new UnrealBloomPass(
        new THREE.Vector2(
            window.innerWidth,
            window.innerHeight
        ),
        0.55, // intensidade
        0.2, // raio
        0.9   // limite de brilho
    );

    composer.addPass(bloomPass);

    return composer;
}