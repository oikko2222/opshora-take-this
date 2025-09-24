import * as THREE from 'three';

let scene, camera, renderer, heartPlanet;

function init() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('container').appendChild(renderer.domElement);

    camera.position.z = 10;

    // Custom Heart-shaped planet
    const heartShape = new THREE.Shape();
    heartShape.moveTo( 25, 25 );
    heartShape.bezierCurveTo( 25, 25, 20, 0, 0, 0 );
    heartShape.bezierCurveTo( -30, 0, -30, 35, -30, 35 );
    heartShape.bezierCurveTo( -30, 55, -10, 77, 25, 95 );
    heartShape.bezierCurveTo( 60, 77, 80, 55, 80, 35 );
    heartShape.bezierCurveTo( 80, 35, 80, 0, 50, 0 );
    heartShape.bezierCurveTo( 35, 0, 25, 25, 25, 25 );

    const geometry = new THREE.ExtrudeGeometry( heartShape, { depth: 8, bevelEnabled: true, bevelSegments: 2, steps: 2, bevelSize: 1, bevelThickness: 1 } );
    const material = new THREE.MeshBasicMaterial({ color: 0xff69b4, wireframe: true });
    heartPlanet = new THREE.Mesh(geometry, material);

    heartPlanet.position.set(0, -10, 0);
    heartPlanet.scale.set(0.2, 0.2, 0.2);
    heartPlanet.rotation.x = -Math.PI / 2;
    scene.add(heartPlanet);

    // Light
    const pointLight = new THREE.PointLight(0xffffff, 1, 100);
    pointLight.position.set(0, 0, 5);
    scene.add(pointLight);
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    animate();
}

function animate() {
    requestAnimationFrame(animate);
    heartPlanet.rotation.x += 0.005;
    heartPlanet.rotation.y += 0.005;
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
    noButton.classList.add('no-btn-small');
    setTimeout(() => {
        window.location.href = 'proposal_page_3.html';
    }, 500);
});

init();