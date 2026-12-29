import * as THREE from "three";

export function createCinematicCamera(camera, controls) {

    const startPosition = new THREE.Vector3(
        0,
        8,
        22
    );

    const finalPosition = new THREE.Vector3(
        0,
        1.2,
        8
    );

    const target = new THREE.Vector3(
        0,
        0,
        0
    );

    const introDuration = 7;

    let progress = 0;
    let introFinished = false;

    // Coloca a câmera na posição inicial
    camera.position.copy(startPosition);

    // Desativa os controles durante a introdução
    controls.enabled = false;
    controls.target.copy(target);

    function smoothStep(value) {
        return value * value * (3 - 2 * value);
    }

    function update(deltaTime) {

        if (introFinished) {
            return;
        }

        progress += deltaTime / introDuration;

        progress = Math.min(progress, 1);

        const smoothProgress = smoothStep(progress);

        // Move suavemente da posição inicial até a final
        camera.position.lerpVectors(
            startPosition,
            finalPosition,
            smoothProgress
        );

        camera.lookAt(target);

        // Quando a introdução termina
        if (progress >= 1) {

            introFinished = true;

            // Libera os controles
            controls.enabled = true;

            controls.target.copy(target);

            // Rotação automática suave
            controls.autoRotate = true;
            controls.autoRotateSpeed = 0.35;

            controls.update();
        }
    }

    function restart() {

        progress = 0;
        introFinished = false;

        camera.position.copy(startPosition);

        controls.enabled = false;
        controls.autoRotate = false;
    }

    return {
        update,
        restart
    };
}