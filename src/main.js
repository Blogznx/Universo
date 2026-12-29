import "./style.css";
import "./core/loadingManager.js";
import { createPhotos } from "./objects/photos.js";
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

// ========================================
// CONTROLES DA CÂMERA
// ========================================

const controls = new OrbitControls(
    camera,
    renderer.domElement
);

controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.maxDistance = 40;
controls.minDistance = 3;

controls.enablePan = false;

controls.rotateSpeed =
    isMobile ? 0.45 : 0.7;

controls.zoomSpeed =
    isMobile ? 0.55 : 1;

controls.touches = {
    ONE: THREE.TOUCH.ROTATE,
    TWO: THREE.TOUCH.DOLLY_ROTATE
};

// ========================================
// CÂMERA CINEMATOGRÁFICA
// ========================================

const cinematicCamera = createCinematicCamera(
    camera,
    controls
);

// ========================================
// TELA INICIAL
// ========================================

const intro = document.getElementById("intro");
const startButton = document.getElementById("start-button");

let experienceStarted = false;
let experienceStartTime = 0;

// Bloqueia os controles antes do clique inicial
controls.enabled = false;

// ========================================
// MENSAGEM AO CLICAR NOS CORAÇÕES
// ========================================

const heartMessage =
    document.getElementById("heart-message");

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
// LUZES
// ========================================

createLights(scene);

// ========================================
// BLOOM
// ========================================

const composer = createBloom(
    renderer,
    scene,
    camera
);

// ========================================
// OBJETOS DA CENA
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
// ADICIONA TUDO À CENA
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
// RELÓGIO E VARIÁVEIS
// ========================================

const clock = new THREE.Clock();

let moonAngle = 0;

// ========================================
// RAYCASTER PARA CLICAR NOS CORAÇÕES
// ========================================

const raycaster = new THREE.Raycaster();
let selectedPhoto = null;

const photoOverlay = document.createElement("div");

photoOverlay.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(5, 3, 20, 0.88);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    cursor: pointer;
    backdrop-filter: blur(8px);
`;

const enlargedPhoto = document.createElement("img");

enlargedPhoto.style.cssText = `
    max-width: 85%;
    max-height: 80%;
    object-fit: contain;
    border: 3px solid #ffb6dc;
    border-radius: 16px;
    box-shadow: 0 0 35px #ff69b4;
`;

photoOverlay.appendChild(enlargedPhoto);
document.body.appendChild(photoOverlay);

photoOverlay.addEventListener("click", () => {
    photoOverlay.style.display = "none";
    selectedPhoto = null;
});
const pointer = new THREE.Vector2();

function handleHeartClick(event) {
    if (!experienceStarted) {
        return;
    }

    pointer.x =
        (event.clientX / window.innerWidth) * 2 - 1;

    pointer.y =
        -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(
        pointer,
        camera
    );

    const intersections =
        raycaster.intersectObjects(
            hearts.children,
            true
        );

    if (intersections.length === 0) {
        return;
    }

    const randomIndex =
        Math.floor(
            Math.random() *
            heartMessages.length
        );

    heartMessage.textContent =
        heartMessages[randomIndex];

    heartMessage.classList.add("visible");

    clearTimeout(heartMessageTimeout);

    heartMessageTimeout = setTimeout(() => {
        heartMessage.classList.remove("visible");
    }, 3500);
}

window.addEventListener(
    "click",
    handleHeartClick
);
function handlePhotoClick(event) {
    if (!experienceStarted || photoOverlay.style.display === "flex") {
        return;
    }

    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const intersections = raycaster.intersectObjects(
        photos.children,
        true
    );

    if (intersections.length === 0) return;

    const photo = intersections[0].object;

    if (!photo.material.map) return;

    enlargedPhoto.src = photo.material.map.image.src;
    photoOverlay.style.display = "flex";
}

window.addEventListener("click", handlePhotoClick);

// ========================================
// BOTÃO INICIAL
// ========================================

startButton.addEventListener("click", () => {
    experienceStarted = true;

    experienceStartTime = clock.elapsedTime;

    intro.classList.add("hidden");

    cinematicCamera.restart();
});
let pageVisible = true;

document.addEventListener(
    "visibilitychange",
    () => {
        pageVisible = !document.hidden;

        if (pageVisible) {
            clock.getDelta();
        }
    }
);

// ========================================
// ANIMAÇÃO
// ========================================

function animate() {
    requestAnimationFrame(animate);

if (!pageVisible) {
    return;
}

    const deltaTime = clock.getDelta();
    const elapsedTime = clock.elapsedTime;

    const experienceTime = experienceStarted
        ? elapsedTime - experienceStartTime
        : 0;

    // Câmera cinematográfica após o clique
    if (experienceStarted) {
        cinematicCamera.update(deltaTime);
    }

    controls.update();

    // Planeta
    planet.rotation.y += 0.003;

    // Nuvens
    clouds.rotation.y += 0.0035;

    // Anel
    ring.rotation.y += 0.001;

    // Estrelas
    stars.rotation.y += 0.0002;
    stars.rotation.x += 0.00003;

    // Galáxia
    galaxy.rotation.y += 0.0004;

    // Fotos flutuando na galáxia
photos.children.forEach((photo) => {
    const data = photo.userData;

    photo.position.y =
        data.baseY +
        Math.sin(elapsedTime * 1.2 + data.floatOffset) * 0.2;

    photo.lookAt(camera.position);
});

    // Nebulosas
    nebulas.rotation.y += 0.0001;
    nebulas.rotation.z += 0.00003;

    // Lua orbitando
    moonAngle += 0.005;

    moon.position.x =
        Math.cos(moonAngle) * 4;

    moon.position.z =
        Math.sin(moonAngle) * 4;

    moon.rotation.y += 0.002;

    // Corações
    hearts.children.forEach((heart) => {
        const data = heart.userData;

        data.orbitAngle += data.orbitSpeed;

        heart.position.x =
            Math.cos(data.orbitAngle) *
            data.orbitRadius;

        heart.position.z =
            Math.sin(data.orbitAngle) *
            data.orbitRadius;

        heart.position.y =
            data.baseY +
            Math.sin(
                elapsedTime * 1.5 +
                data.floatOffset
            ) *
            0.25;

        heart.rotation.y += 0.01;
        heart.rotation.z += 0.004;
    });

    // Flores
    flowers.children.forEach((flower) => {
        const data = flower.userData;

        data.orbitAngle += data.orbitSpeed;

        flower.position.x =
            Math.cos(data.orbitAngle) *
            data.orbitRadius;

        flower.position.z =
            Math.sin(data.orbitAngle) *
            data.orbitRadius;

        flower.position.y =
            data.baseY +
            Math.sin(
                elapsedTime * 1.2 +
                data.floatOffset
            ) *
            0.3;

        flower.rotation.z += 0.006;
        flower.rotation.y += 0.003;
    });

    // Mensagens
    messages.children.forEach((message) => {
        const data = message.userData;

        const messageTime =
            experienceTime - data.delay;

        const fadeProgress =
            THREE.MathUtils.clamp(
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
            ) *
            (data.highlighted ? 0.12 : 0.18);

        if (
            data.highlighted &&
            fadeProgress > 0
        ) {
            const pulse =
                1 +
                Math.sin(
                    experienceTime * 2
                ) *
                0.035;

            message.scale.x =
                data.originalScaleX *
                pulse;

            message.scale.y =
                data.originalScaleY *
                pulse;
        }
    });

    // Renderização com Bloom
    composer.render();
}

// Inicia a animação
animate();

// ========================================
// REDIMENSIONAMENTO OTIMIZADO
// ========================================

let resizeTimeout;

window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);

    resizeTimeout = setTimeout(() => {
        const width = window.innerWidth;
        const height = window.innerHeight;

        // Atualiza a câmera
        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        // Ajusta a resolução conforme o dispositivo
        renderer.setPixelRatio(
            Math.min(
                window.devicePixelRatio,
                isMobile ? 1.25 : 2
            )
        );

        // Atualiza o renderizador
        renderer.setSize(
            width,
            height,
            false
        );

        // Atualiza o Bloom
        composer.setSize(
            width,
            height
        );
    }, 100);
});
