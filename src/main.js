
import "./style.css";
import "./core/loadingManager.js";
import * as THREE from "three";

import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

import { scene } from "./core/scene";
import { camera } from "./core/camera";
import {
    renderer,
    isMobile
} from "./core/renderer";
import { createLights } from "./core/lights";
import { createCinematicCamera } from "./core/cinematicCamera.js";

import { createBloom } from "./effects/bloom";

import { createPlanet } from "./objects/planet";
import { createMoon } from "./objects/moon";
import { createAtmosphere } from "./objects/atmosphere";
import { createClouds } from "./objects/clouds";
import { createStars } from "./objects/stars";
import { createGalaxy } from "./objects/galaxy";
import { createParticleRing } from "./objects/ring.js";
import { createNebulas } from "./objects/nebula.js";
import { createHearts } from "./objects/hearts.js";
import { createFlowers } from "./objects/flowers.js";
import { createMessages } from "./objects/messages.js";
import { createPhotos } from "./objects/photos.js";

// ========================================
// CONTROLES DA CÂMERA
// ========================================

const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.maxDistance = 40;
controls.minDistance = 3;
controls.enablePan = false;

controls.rotateSpeed = isMobile ? 0.45 : 0.7;
controls.zoomSpeed = isMobile ? 0.55 : 1;

controls.touches = {
    ONE: THREE.TOUCH.ROTATE,
    TWO: THREE.TOUCH.DOLLY_ROTATE
};

// ========================================
// CÂMERA CINEMATOGRÁFICA
// ========================================

const cinematicCamera = createCinematicCamera(camera, controls);

// ========================================
// TELA INICIAL
// ========================================

const intro = document.getElementById("intro");
const startButton = document.getElementById("start-button");

let experienceStarted = false;
let experienceStartTime = 0;

controls.enabled = false;

// ========================================
// MENSAGENS DOS CORAÇÕES
// ========================================

const heartMessage = document.getElementById("heart-message");

const heartMessages = [
    "Você faz o universo mais bonito 💖",
    "Meu lugar favorito sempre será ao seu lado ✨",
    "Eu te adoro 💕",
    "Você é a parte mais bonita dos meus dias 🌸",
    "Que sorte a minha ter encontrado você 💗",
    "Estou sempre contigo, não importa a distância 🌌",
    "Eu te Lovo Luisa 💖"
];

let heartMessageTimeout;

// ========================================
// LUZES E BLOOM
// ========================================

createLights(scene);

const composer = createBloom(renderer, scene, camera);

// ========================================
// OBJETOS
// ========================================

const planet = createPlanet();
const moon = createMoon();
const atmosphere = createAtmosphere();
const clouds = createClouds();
const ring = createParticleRing();
const nebulas = createNebulas();
const hearts = createHearts();
const flowers = createFlowers();
const messages = createMessages();
const stars = createStars();
const galaxy = createGalaxy();
const photos = createPhotos();

// ========================================
// ADICIONAR À CENA
// ========================================

scene.add(planet);
scene.add(moon);
scene.add(atmosphere);
scene.add(clouds);
scene.add(ring);
scene.add(nebulas);
scene.add(hearts);
scene.add(flowers);
scene.add(messages);
scene.add(stars);
scene.add(galaxy);
scene.add(photos);

// ========================================
// RELÓGIO
// ========================================

const clock = new THREE.Clock();
let moonAngle = 0;

// ========================================
// RAYCASTER
// ========================================

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

// ========================================
// CAMADA DE INTERAÇÃO
// ========================================

// Os objetos principais ficam na camada 0.
// As partículas decorativas não serão usadas
// para selecionar fotos ou corações.

raycaster.layers.set(0);

// ========================================
// AMPLIAÇÃO DAS FOTOS
// ========================================

const photoOverlay = document.createElement("div");

photoOverlay.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(5, 3, 20, 0.90);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 99999;
    cursor: pointer;
    backdrop-filter: blur(8px);
    opacity: 0;
    transition: opacity 350ms ease;
`;

const enlargedPhoto = document.createElement("img");

enlargedPhoto.style.cssText = `
    max-width: 85vw;
    max-height: 80vh;
    width: auto;
    height: auto;
    object-fit: contain;
    border: 3px solid #ffb6dc;
    border-radius: 18px;
    box-shadow:
        0 0 20px #ff69b4,
        0 0 45px #ff1493,
        0 0 75px rgba(255, 105, 180, 0.5);
    opacity: 0;
    transform: scale(0.65);
    transition:
        transform 450ms cubic-bezier(0.2, 0.8, 0.2, 1),
        opacity 350ms ease;
`;

photoOverlay.appendChild(enlargedPhoto);
document.body.appendChild(photoOverlay);

// ========================================
// FECHAR FOTO
// ========================================

let photoCloseTimeout;

photoOverlay.addEventListener("click", (event) => {
    event.stopPropagation();

    if (photoOverlay.style.display !== "flex") return;

    clearTimeout(photoCloseTimeout);

    enlargedPhoto.style.opacity = "0";
    enlargedPhoto.style.transform = "scale(0.65)";
    photoOverlay.style.opacity = "0";

    photoCloseTimeout = setTimeout(() => {
        photoOverlay.style.display = "none";
        enlargedPhoto.src = "";
    }, 350);
});

// ========================================
// COORDENADAS DO CLIQUE
// ========================================

function updatePointer(event) {
    const rect = renderer.domElement.getBoundingClientRect();

    if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
    ) {
        return false;
    }

    pointer.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

    pointer.y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    return true;
}

// ========================================
// CLIQUE NOS CORAÇÕES
// ========================================

function handleHeartClick(event) {
    if (!experienceStarted) return;
    if (photoOverlay.style.display === "flex") return;
    if (!updatePointer(event)) return;

    const intersections = raycaster.intersectObjects(
        hearts.children,
        true
    );

    if (intersections.length === 0) return;

    const randomIndex = Math.floor(
        Math.random() * heartMessages.length
    );

    heartMessage.textContent = heartMessages[randomIndex];
    heartMessage.classList.add("visible");

    clearTimeout(heartMessageTimeout);

    heartMessageTimeout = setTimeout(() => {
        heartMessage.classList.remove("visible");
    }, 3500);
}

// ========================================
// CLIQUE NAS FOTOS
// ========================================

function handlePhotoClick(event) {
    if (!experienceStarted) return;
    if (photoOverlay.style.display === "flex") return;
    if (!updatePointer(event)) return;

    const intersections = raycaster.intersectObjects(
        photos.children,
        true
    );

    let selectedPhoto = null;

    for (const hit of intersections) {
        let object = hit.object;

        while (object && object !== photos) {
            if (
                object.isMesh &&
                object.material &&
                !Array.isArray(object.material) &&
                object.material.map
            ) {
                selectedPhoto = object;
                break;
            }

            object = object.parent;
        }

        if (selectedPhoto) break;
    }

    if (!selectedPhoto) return;

    const texture = selectedPhoto.material.map;

    if (!texture || !texture.image) return;

    const imageSource = texture.image.currentSrc ||
        texture.image.src;

    if (!imageSource) return;

    clearTimeout(photoCloseTimeout);

    enlargedPhoto.src = imageSource;

    photoOverlay.style.display = "flex";
    photoOverlay.style.transition = "none";
    photoOverlay.style.opacity = "0";

    enlargedPhoto.style.transition = "none";
    enlargedPhoto.style.opacity = "0";
    enlargedPhoto.style.transform = "scale(0.65)";

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            photoOverlay.style.transition =
                "opacity 350ms ease";

            enlargedPhoto.style.transition =
                "transform 450ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 350ms ease";

            photoOverlay.style.opacity = "1";
            enlargedPhoto.style.opacity = "1";
            enlargedPhoto.style.transform = "scale(1)";
        });
    });
}

// ========================================
// EVENTOS DE CLIQUE
// ========================================

// Um único evento controla as duas interações.
// A foto tem prioridade quando selecionada.

function handleSceneClick(event) {
    if (!experienceStarted) return;
    if (photoOverlay.style.display === "flex") return;

    if (!updatePointer(event)) return;

    const photoHits = raycaster.intersectObjects(
        photos.children,
        true
    );

    let photoFound = false;

    for (const hit of photoHits) {
        let object = hit.object;

        while (object && object !== photos) {
            if (
                object.isMesh &&
                object.material &&
                !Array.isArray(object.material) &&
                object.material.map
            ) {
                photoFound = true;
                break;
            }

            object = object.parent;
        }

        if (photoFound) break;
    }

    if (photoFound) {
        handlePhotoClick(event);
        return;
    }

    handleHeartClick(event);
}

renderer.domElement.addEventListener(
    "click",
    handleSceneClick
);

// ========================================
// BOTÃO INICIAL
// ========================================

startButton.addEventListener("click", () => {
    experienceStarted = true;

    experienceStartTime = clock.elapsedTime;

    intro.classList.add("hidden");

    controls.enabled = true;

    cinematicCamera.restart();
});

// ========================================
// VISIBILIDADE DA PÁGINA
// ========================================

let pageVisible = true;

document.addEventListener("visibilitychange", () => {
    pageVisible = !document.hidden;

    if (pageVisible) {
        clock.getDelta();
    }
});

// ========================================
// ANIMAÇÃO
// ========================================

function animate() {
    requestAnimationFrame(animate);

    if (!pageVisible) return;

    const deltaTime = clock.getDelta();
    const elapsedTime = clock.elapsedTime;

    const experienceTime = experienceStarted
        ? elapsedTime - experienceStartTime
        : 0;

    if (experienceStarted) {
        cinematicCamera.update(deltaTime);
    }

    controls.update();

    // PLANETA
    planet.rotation.y += 0.003;

    // NUVENS
    clouds.rotation.y += 0.0035;

    // ANEL
    ring.rotation.y += 0.001;

    // ESTRELAS
    stars.rotation.y += 0.0002;
    stars.rotation.x += 0.00003;

    // GALÁXIA
    galaxy.rotation.y += 0.0004;

    // NEBULOSAS
    nebulas.rotation.y += 0.0001;
    nebulas.rotation.z += 0.00003;

    // LUA
    moonAngle += 0.005;

    moon.position.x = Math.cos(moonAngle) * 4;
    moon.position.z = Math.sin(moonAngle) * 4;

    moon.rotation.y += 0.002;

    // CORAÇÕES
    hearts.children.forEach((heart) => {
        const data = heart.userData;

        data.orbitAngle += data.orbitSpeed;

        heart.position.x =
            Math.cos(data.orbitAngle) * data.orbitRadius;

        heart.position.z =
            Math.sin(data.orbitAngle) * data.orbitRadius;

        heart.position.y =
            data.baseY +
            Math.sin(
                elapsedTime * 1.5 + data.floatOffset
            ) * 0.25;

        heart.rotation.y += 0.01;
        heart.rotation.z += 0.004;
    });

    // FLORES
    flowers.children.forEach((flower) => {
        const data = flower.userData;

        data.orbitAngle += data.orbitSpeed;

        flower.position.x =
            Math.cos(data.orbitAngle) * data.orbitRadius;

        flower.position.z =
            Math.sin(data.orbitAngle) * data.orbitRadius;

        flower.position.y =
            data.baseY +
            Math.sin(
                elapsedTime * 1.2 + data.floatOffset
            ) * 0.3;

        flower.rotation.z += 0.006;
        flower.rotation.y += 0.003;
    });

    // MENSAGENS
    messages.children.forEach((message) => {
        const data = message.userData;

        const messageTime = experienceTime - data.delay;

        const fadeProgress = THREE.MathUtils.clamp(
            messageTime / data.fadeDuration,
            0,
            1
        );

        const smoothFade =
            fadeProgress *
            fadeProgress *
            (3 - 2 * fadeProgress);

        message.material.opacity = smoothFade;

        message.position.y =
            data.baseY +
            Math.sin(
                experienceTime * data.floatSpeed +
                data.floatOffset
            ) * (data.highlighted ? 0.12 : 0.18);

        if (data.highlighted && fadeProgress > 0) {
            const pulse =
                1 + Math.sin(experienceTime * 2) * 0.035;

            message.scale.x = data.originalScaleX * pulse;
            message.scale.y = data.originalScaleY * pulse;
        }
    });

    // FOTOS E PARTÍCULAS
    photos.children.forEach((photo) => {
        const data = photo.userData;

        photo.position.y =
            data.baseY +
            Math.sin(
                elapsedTime * 1.2 + data.floatOffset
            ) * 0.2;

        photo.lookAt(camera.position);

        if (data.particles) {
            data.particles.children.forEach((star) => {
                const offset = star.userData.floatOffset;

                const pulse =
                    0.65 +
                    Math.sin(elapsedTime * 2.5 + offset) * 0.35;

                star.scale.setScalar(
                    star.userData.baseScale * pulse
                );

                star.position.y =
                    star.userData.baseY +
                    Math.sin(elapsedTime * 1.2 + offset) * 0.035;
            });
        }
    });

    // RENDERIZAÇÃO
    composer.render();
}

animate();

// ========================================
// REDIMENSIONAMENTO
// ========================================

let resizeTimeout;

window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);

    resizeTimeout = setTimeout(() => {
        const width = window.innerWidth;
        const height = window.innerHeight;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setPixelRatio(
            Math.min(
                window.devicePixelRatio,
                isMobile ? 1.25 : 2
            )
        );

        renderer.setSize(width, height, false);
        composer.setSize(width, height);
    }, 100);
});
