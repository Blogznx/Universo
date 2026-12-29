
import * as THREE from "three";

const photoPaths = [
    "/fotos/foto1.jpg",
    "/fotos/foto2.jpg",
    "/fotos/foto3.jpg",
    "/fotos/foto4.jpg",
    "/fotos/foto5.jpg",
    "/fotos/foto6.jpg",
    "/fotos/foto7.jpg"
];

export function createPhotos() {
    const group = new THREE.Group();
    const loader = new THREE.TextureLoader();

    const photoObjects = [];
    const radius = 8;

    photoPaths.forEach((path, index) => {
        loader.load(
            path,
            (texture) => {
                texture.colorSpace = THREE.SRGBColorSpace;

                const geometry = new THREE.PlaneGeometry(1.8, 1.35);

                const material = new THREE.MeshBasicMaterial({
                    map: texture,
                    side: THREE.DoubleSide,
                    transparent: true
                });

                const photo = new THREE.Mesh(geometry, material);

                const angle =
                    (index / photoPaths.length) * Math.PI * 2;

                photo.position.set(
                    Math.cos(angle) * radius,
                    Math.sin(index * 1.2) * 2,
                    Math.sin(angle) * radius
                );

                photo.lookAt(0, 0, 0);

                // Moldura luminosa
                const frameGeometry = new THREE.EdgesGeometry(
                    new THREE.PlaneGeometry(1.92, 1.47)
                );

                const frameMaterial = new THREE.LineBasicMaterial({
                    color: 0xff80c8,
                    transparent: true,
                    opacity: 0.95
                });

                const frame = new THREE.LineSegments(
                    frameGeometry,
                    frameMaterial
                );

                frame.position.z = 0.015;
                photo.add(frame);

                // Luz decorativa ao redor
                const glow = new THREE.Sprite(
                    new THREE.SpriteMaterial({
                        color: 0xff69b4,
                        transparent: true,
                        opacity: 0.18,
                        blending: THREE.AdditiveBlending,
                        depthWrite: false
                    })
                );

                glow.scale.set(2.5, 2, 1);
                glow.position.z = -0.04;

                photo.add(glow);

                photo.userData.baseY = photo.position.y;
                photo.userData.floatOffset = index;
                photo.userData.originalScale = 1;

                group.add(photo);
                photoObjects.push(photo);
            },
            undefined,
            (error) => {
                console.error("Erro ao carregar foto:", path, error);
            }
        );
    });

    group.userData.photoObjects = photoObjects;

    return group;
}
