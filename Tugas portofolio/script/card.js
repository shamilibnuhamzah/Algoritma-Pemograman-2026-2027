import * as THREE from 'three';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    50,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);
camera.position.set(0, 0, 7);

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;

const container = document.querySelector('#card-container');
container.appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry(2.6, 3.8, 0.18);

const loader = new THREE.TextureLoader();
const cardTexture = loader.load('./src/ArcadeGamer.png');
cardTexture.colorSpace = THREE.SRGBColorSpace;

const frontMaterial = new THREE.MeshStandardMaterial({
    map: cardTexture,
    roughness: 0.45,
    metalness: 0.1
});

const sideAndBackMaterial = new THREE.MeshStandardMaterial({
    color: 0x252525,
    roughness: 0.4,
    metalness: 0.3
});

const materials = [
    sideAndBackMaterial,
    sideAndBackMaterial,
    sideAndBackMaterial,
    sideAndBackMaterial,
    frontMaterial,
    sideAndBackMaterial
];

const card = new THREE.Mesh(geometry, materials);
card.position.set(0, 0, 0);
scene.add(card);

const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
keyLight.position.set(3, 4, 5);
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0xffd24c, 1.2);
rimLight.position.set(-4, -2, -3);
scene.add(rimLight);

const ambient = new THREE.AmbientLight(0xffffff, 0.8);
scene.add(ambient);

let targetRotX = 0;
let targetRotY = 0;

window.addEventListener('mousemove', (event) => {
    const nx = (event.clientX / window.innerWidth) * 2 - 1;
    const ny = (event.clientY / window.innerHeight) * 2 - 1;

    targetRotY = nx * 0.45;
    targetRotX = -ny * 0.35;
});

// Deteksi klik pada mesh 3D menggunakan Raycaster
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let isRotating = true; // pakai let agar bisa diubah

renderer.domElement.addEventListener('click', (event) => {
    const rect = renderer.domElement.getBoundingClientRect();

    // Konversi koordinat klik ke Normalized Device Coordinates (-1 s/d 1)
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObject(card, false);

    if (hits.length > 0) {
        isRotating = !isRotating;
    }
});

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();

    if (isRotating) {
        card.rotation.y += 0.02;
    }

    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});