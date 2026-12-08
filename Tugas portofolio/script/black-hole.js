
import * as THREE from 'three';

// =================================
// 1. CONTAINER
// =================================

const container = document.querySelector(".layer4");

if (!container) {
    throw new Error("Layer 4 tidak ditemukan!");
}

// =================================
// 2. SCENE & CAMERA
// =================================

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    100
);

camera.position.z = 7;

// =================================
// 3. RENDERER
// =================================

const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
});

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderer.setSize(
    container.clientWidth,
    container.clientHeight
);

container.appendChild(renderer.domElement);

// =================================
// 4. BLACK HOLE GROUP
// =================================

const blackHole = new THREE.Group();

scene.add(blackHole);

// =================================
// 5. ACCRETION DISK
// =================================

const disk = new THREE.Group();

blackHole.add(disk);

// Kemiringan cincin
disk.rotation.x = -0.35;

// Partikel
const particleCount = 7000;

const positions = new Float32Array(particleCount * 3);
const colors = new Float32Array(particleCount * 3);
const sizes = new Float32Array(particleCount);

const color1 = new THREE.Color("#ff3b18");
const color2 = new THREE.Color("#ffae38");
const color3 = new THREE.Color("#7d42ff");
const color4 = new THREE.Color("#30cfff");

const particlesData = [];

for (let i = 0; i < particleCount; i++) {

    const radius = 1.05 + Math.random() * 1.45;

    const angle = Math.random() * Math.PI * 2;

    const spread = (Math.random() - 0.5) * 0.18;

    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = Math.sin(angle) * radius * 0.48 + spread;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 0.16;

    // Gradasi warna berdasarkan posisi
    const t = Math.random();

    let color;

    if (t < 0.33) {
        color = color1.clone().lerp(color2, t * 3);
    } else if (t < 0.66) {
        color = color2.clone().lerp(color3, (t - 0.33) * 3);
    } else {
        color = color3.clone().lerp(color4, (t - 0.66) * 3);
    }

    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;

    sizes[i] = Math.random();

    particlesData.push({
        radius,
        angle,
        speed: 0.0015 + Math.random() * 0.003
    });
}

const particleGeometry = new THREE.BufferGeometry();

particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
);

particleGeometry.setAttribute(
    "color",
    new THREE.BufferAttribute(colors, 3)
);

const particleMaterial = new THREE.PointsMaterial({
    size: 0.045,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true
});

const particles = new THREE.Points(
    particleGeometry,
    particleMaterial
);

disk.add(particles);

// =================================
// 6. GLOWING RINGS
// =================================

function createRing(radius, color, opacity, thickness) {

    const geometry = new THREE.TorusGeometry(
        radius,
        thickness,
        12,
        180
    );

    const material = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const ring = new THREE.Mesh(geometry, material);

    ring.scale.y = 0.48;

    disk.add(ring);

    return ring;
}

createRing(1.15, "#ff6b22", 0.8, 0.035);
createRing(1.45, "#a34cff", 0.35, 0.025);
createRing(1.85, "#28bfff", 0.25, 0.018);

// =================================
// 7. BLACK HOLE CORE
// =================================

const coreGeometry = new THREE.SphereGeometry(
    0.78,
    64,
    64
);

const coreMaterial = new THREE.MeshBasicMaterial({
    color: 0x000000
});

const core = new THREE.Mesh(
    coreGeometry,
    coreMaterial
);

core.position.z = 0.18;

blackHole.add(core);

// =================================
// 8. INNER GLOW
// =================================

const glowGeometry = new THREE.SphereGeometry(
    0.83,
    48,
    48
);

const glowMaterial = new THREE.MeshBasicMaterial({
    color: "#6428aa",
    transparent: true,
    opacity: 0.12,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending
});

const glow = new THREE.Mesh(
    glowGeometry,
    glowMaterial
);

glow.position.z = 0.12;

blackHole.add(glow);

// =================================
// 9. MOUSE INTERACTION
// =================================

let mouseX = 0;
let mouseY = 0;

window.addEventListener("pointermove", (event) => {

    mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (event.clientY / window.innerHeight - 0.5) * 2;

});

// =================================
// 10. ANIMATION
// =================================

const clock = new THREE.Clock();

function animate() {

    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();

    // Rotasi disk
    disk.rotation.z += 0.002;

    // Animasi partikel
    const pos = particleGeometry.attributes.position.array;

    for (let i = 0; i < particleCount; i++) {

        const p = particlesData[i];

        p.angle += p.speed;

        pos[i * 3] = Math.cos(p.angle) * p.radius;

        pos[i * 3 + 1] =
            Math.sin(p.angle) * p.radius * 0.48;
    }

    particleGeometry.attributes.position.needsUpdate = true;

    // Respons terhadap mouse
    blackHole.rotation.y +=
        (mouseX * 0.12 - blackHole.rotation.y) * 0.025;

    blackHole.rotation.x +=
        (-mouseY * 0.08 - blackHole.rotation.x) * 0.025;

    // Glow berdenyut
    glow.scale.setScalar(
        1 + Math.sin(time * 2) * 0.025
    );

    renderer.render(scene, camera);
}

animate();

// =================================
// 11. RESPONSIVE
// =================================

const resizeObserver = new ResizeObserver(() => {

    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);

});

resizeObserver.observe(container);

console.log("Container:", container);
console.log("Width:", container.clientWidth);
console.log("Height:", container.clientHeight);