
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

                const material = new THREE.MeshBasicMaterial({
                    map: texture,
                    side: THREE.DoubleSide
                });

                const geometry = new THREE.PlaneGeometry(1.8, 1.35);
                const photo = new THREE.Mesh(geometry, material);

                const angle = (index / photoPaths.length) * Math.PI * 2;

                photo.position.set(
                    Math.cos(angle) * radius,
                    Math.sin(index * 1.2) * 2,
                    Math.sin(angle) * radius
                );

                photo.lookAt(0, 0, 0);

                const frame = new THREE.LineSegments(
                    new THREE.EdgesGeometry(geometry),
                    new THREE.LineBasicMaterial({
                        color: 0xffb6dc
                    })
                );

                photo.add(frame);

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
