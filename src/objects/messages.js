import * as THREE from "three";

function createTextSprite(text, options = {}) {
    const {
        fontSize = 54,
        color = "#ffffff",
        glowColor = "#ff69b4",
        scale = 1,
        highlighted = false
    } = options;

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    canvas.width = highlighted ? 1600 : 1200;
    canvas.height = highlighted ? 300 : 220;

    context.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    context.textAlign = "center";
    context.textBaseline = "middle";

    context.font = `${
        highlighted ? "bold" : "600"
    } ${fontSize}px Arial`;

    context.shadowColor = glowColor;
    context.shadowBlur = highlighted ? 40 : 22;

    context.fillStyle = color;

    context.fillText(
        text,
        canvas.width / 2,
        canvas.height / 2
    );

    // Segunda camada para reforçar o brilho
    context.shadowBlur = highlighted ? 15 : 8;

    context.fillText(
        text,
        canvas.width / 2,
        canvas.height / 2
    );

    const texture = new THREE.CanvasTexture(canvas);

    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;

    const material = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    const sprite = new THREE.Sprite(material);

    const width =
        highlighted ? 7.2 * scale : 5.2 * scale;

    const height =
        highlighted ? 1.35 * scale : 0.95 * scale;

    sprite.scale.set(width, height, 1);

    return sprite;
}

export function createMessages() {
    const group = new THREE.Group();

    const messages = [
        {
            text: "Eu te amo Lu",
            position: [-5.5, 1.8, 0],
            scale: 0.78
        },
        {
            text: "Você significa o universo pra mim",
            position: [5.7, 1.5, -1.5],
            scale: 0.7
        },
        {
            text: "Meu lugar favorito é ao seu lado",
            position: [-5.4, -1.3, -2],
            scale: 0.7
        },
        {
            text: "Amo tudo em você",
            position: [5.3, -1.5, 0.5],
            scale: 0.68
        },
        {
            text: "O universo não se compara a VOCÊ",
            position: [-3.8, -3.1, 1.5],
            scale: 0.75
        },
        {
            text: "TE AMOOOOO",
            position: [4.2, -3, -1],
            scale: 0.9,
            color: "#ff8fd2",
            glowColor: "#ff1493"
        }
    ];

    messages.forEach((message, index) => {
        const sprite = createTextSprite(message.text, {
            fontSize: 52,
            color: message.color || "#ffffff",
            glowColor:
                message.glowColor || "#ff69b4",
            scale: message.scale
        });

        sprite.position.set(...message.position);

        sprite.userData = {
            baseY: message.position[1],

            floatOffset: index * 0.9,

            floatSpeed:
                0.6 +
                Math.random() *
                0.4,

            // Primeira frase surge após 2 segundos.
            // As próximas esperam mais 1,4 segundo.
            delay: 2 + index * 1.4,

            fadeDuration: 1.8,

            highlighted: false,

            originalScaleX: sprite.scale.x,
            originalScaleY: sprite.scale.y
        };

        group.add(sprite);
    });

    // Mensagem principal
    const birthdayMessage = createTextSprite(
        "Um universo somente para Luisa",
        {
            fontSize: 86,
            color: "#ffffff",
            glowColor: "#ff2f9b",
            scale: 1,
            highlighted: true
        }
    );

    birthdayMessage.position.set(0, 3.3, 0);

    birthdayMessage.userData = {
        baseY: 3.3,

        floatOffset: 0,

        floatSpeed: 0.7,

        // Aparece antes das demais.
        delay: 0.6,

        fadeDuration: 2,

        highlighted: true,

        originalScaleX:
            birthdayMessage.scale.x,

        originalScaleY:
            birthdayMessage.scale.y
    };

    group.add(birthdayMessage);

    group.name = "RomanticMessages";

    return group;
}