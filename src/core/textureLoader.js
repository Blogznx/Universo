import * as THREE from "three";

import {
    loadingManager
} from "./loadingManager.js";

export const textureLoader =
    new THREE.TextureLoader(
        loadingManager
    );