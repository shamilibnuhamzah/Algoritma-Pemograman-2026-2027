
import * as THREE from 'three';

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);

camera.position.z = 10;

// Renderer
const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

document.querySelector('#card-container').appendChild(renderer.domElement);

// Card Geometry
const geometry = new THREE.BoxGeometry(2, 3, 0.10);

// Material
const material = new THREE.MeshStandardMaterial({
    color: 0x252525,
    metalness: 0.3,
    roughness: 0.4
});

// Mesh
const card = new THREE.Mesh(geometry, material);
scene.add(card);

// Lighting
const light = new THREE.DirectionalLight(0xffffff, 3);
light.position.set(2, 3, 5);
scene.add(light);

const ambient = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambient);

// Mouse interaction
let mouseX = 0;
let mouseY = 0;

window.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth - 0.5);
    mouseY = (event.clientY / window.innerHeight - 0.5);
});

// Animation
function animate() {
    requestAnimationFrame(animate);

    // Mengikuti gerakan mouse
    // card.rotation.y += (mouseX * 1 - card.rotation.y) * 0.05;
    // card.rotation.x += (-mouseY * 0.5 - card.rotation.x) * 0.05;
    card.rotation.y  += 0.05

    renderer.render(scene, camera);
}

animate();

// Responsive
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
});
