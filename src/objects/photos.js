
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

    const radius = 8;

    photoPaths.forEach((path, index) => {
        loader.load(
            path,
            (texture) => {
                texture.colorSpace = THREE.SRGBColorSpace;

                const geometry = new THREE.PlaneGeometry(1.8, 1.35);

                const material = new THREE.MeshBasicMaterial({
                    map: texture,
                    side: THREE.DoubleSide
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

                // MOLDURA ROSA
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

                // BRILHO AO REDOR DA FOTO
                const glow = new THREE.Sprite(
                    new THREE.SpriteMaterial({
                        color: 0xff69b4,
                        transparent: true,
                        opacity: 0.2,
                        blending: THREE.AdditiveBlending,
                        depthWrite: false
                    })
                );

                glow.scale.set(2.5, 2, 1);
                glow.position.z = -0.04;
                photo.add(glow);

                // PEQUENAS ESTRELAS
                const particles = new THREE.Group();

                for (let i = 0; i < 18; i++) {
                    const starGeometry = new THREE.SphereGeometry(
                        0.025,
                        6,
                        6
                    );

                    const starMaterial = new THREE.MeshBasicMaterial({
                        color: i % 2 === 0 ? 0xffb6dc : 0xffffff
                    });

                    const star = new THREE.Mesh(
                        starGeometry,
                        starMaterial
                    );

                    const particleAngle = Math.random() * Math.PI * 2;
                    const distance = 1.1 + Math.random() * 0.65;

                    star.position.set(
                        Math.cos(particleAngle) * distance,
                        Math.sin(particleAngle) * distance * 0.75,
                        0.05 + Math.random() * 0.15
                    );

                    star.userData.floatOffset = Math.random() * Math.PI * 2;
                    star.userData.baseY = star.position.y;
                    star.userData.baseScale = 0.7 + Math.random() * 0.8;

                    particles.add(star);
                }

                photo.add(particles);

                photo.userData.baseY = photo.position.y;
                photo.userData.floatOffset = index;
                photo.userData.particles = particles;

                group.add(photo);
            },
            undefined,
            (error) => {
                console.error("Erro ao carregar foto:", path, error);
            }
        );
    });

    return group;
}
