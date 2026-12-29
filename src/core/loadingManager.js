import * as THREE from "three";

const loadingScreen =
    document.getElementById("loading-screen");

const loadingProgress =
    document.getElementById("loading-progress");

const loadingPercentage =
    document.getElementById("loading-percentage");

export const loadingManager =
    new THREE.LoadingManager();

loadingManager.onStart = () => {
    loadingProgress.style.width = "0%";
    loadingPercentage.textContent = "0%";
};

loadingManager.onProgress = (
    url,
    itemsLoaded,
    itemsTotal
) => {
    const progress =
        itemsTotal > 0
            ? (itemsLoaded / itemsTotal) * 100
            : 0;

    const roundedProgress =
        Math.round(progress);

    loadingProgress.style.width =
        `${roundedProgress}%`;

    loadingPercentage.textContent =
        `${roundedProgress}%`;
};

loadingManager.onLoad = () => {
    loadingProgress.style.width = "100%";
    loadingPercentage.textContent = "100%";

    setTimeout(() => {
        loadingScreen.classList.add("hidden");
    }, 500);
};

loadingManager.onError = (url) => {
    console.error(
        `Não foi possível carregar: ${url}`
    );

    loadingPercentage.textContent =
        "Erro ao carregar um arquivo";
};