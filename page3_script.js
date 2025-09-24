import * as THREE from 'three';

let scene, camera, renderer, particles, particleSystem;

function init() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('container').appendChild(renderer.domElement);

    camera.position.z = 5;

    // Particles
    const particleCount = 2000;
    particles = new THREE.BufferGeometry();
    const positions = [];
    const colors = [];

    const color = new THREE.Color();
    for (let i = 0; i < particleCount; i++) {
        const x = (Math.random() - 0.5) * 10;
        const y = (Math.random() - 0.5) * 10;
        const z = (Math.random() - 0.5) * 10;
        positions.push(x, y, z);
        color.setRGB(1, 0.5 + Math.random() * 0.5, 0.5 + Math.random() * 0.5);
        colors.push(color.r, color.g, color.b);
    }
    particles.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    particles.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    const pMaterial = new THREE.PointsMaterial({
        size: 0.05,
        vertexColors: true,
        transparent: true,
        opacity: 0.8
    });
    particleSystem = new THREE.Points(particles, pMaterial);
    scene.add(particleSystem);

    animate();
}

function animate() {
    requestAnimationFrame(animate);
    particleSystem.rotation.x += 0.001;
    particleSystem.rotation.y += 0.002;
    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', onWindowResize);

const noButton = document.querySelector('.no-btn');
noButton.addEventListener('click', () => {
    noButton.classList.add('no-btn-hidden');
});

init();