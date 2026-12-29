import * as THREE from "three";

export function createAtmosphere() {
    const geometry = new THREE.SphereGeometry(1.65, 64, 64);

    const material = new THREE.ShaderMaterial({
        uniforms: {
            atmosphereColor: {
                value: new THREE.Color(0x6bbcff)
            },

            intensity: {
                value: 0.90
            },

            power: {
                value: 2.0
            }
        },

        vertexShader: `
            varying vec3 vNormal;
            varying vec3 vViewDirection;

            void main() {
                vec4 worldPosition = modelMatrix * vec4(position, 1.0);

                vNormal = normalize(
                    mat3(modelMatrix) * normal
                );

                vViewDirection = normalize(
                    cameraPosition - worldPosition.xyz
                );

                gl_Position =
                    projectionMatrix *
                    viewMatrix *
                    worldPosition;
            }
        `,

        fragmentShader: `
            uniform vec3 atmosphereColor;
            uniform float intensity;
            uniform float power;

            varying vec3 vNormal;
            varying vec3 vViewDirection;

            void main() {
                float rim =
                    1.0 - max(
                        dot(
                            normalize(vNormal),
                            normalize(vViewDirection)
                        ),
                        0.0
                    );

                float glow =
                    pow(rim, power) * intensity;

                gl_FragColor = vec4(
                    atmosphereColor * glow,
                    glow
                );
            }
        `,

        transparent: true,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        depthWrite: false
    });

    const atmosphere = new THREE.Mesh(
        geometry,
        material
    );

    atmosphere.name = "Atmosphere";

    return atmosphere;
}