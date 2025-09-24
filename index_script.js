import * as THREE from 'three';

let scene, camera, renderer, hearts = []; // এখন heart একটি অ্যারে হবে
const NUM_HEARTS = 10; // যতগুলো হার্ট চান, এই সংখ্যা পরিবর্তন করতে পারেন

function createHeartShape() {
    const heartShape = new THREE.Shape();
    heartShape.moveTo( 25, 25 );
    heartShape.bezierCurveTo( 25, 25, 20, 0, 0, 0 );
    heartShape.bezierCurveTo( -30, 0, -30, 35, -30, 35 );
    heartShape.bezierCurveTo( -30, 55, -10, 77, 25, 95 );
    heartShape.bezierCurveTo( 60, 77, 80, 55, 80, 35 );
    heartShape.bezierCurveTo( 80, 35, 80, 0, 50, 0 );
    heartShape.bezierCurveTo( 35, 0, 25, 25, 25, 25 );
    return heartShape;
}

function init() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); // antialias স্মুথ দেখাবে
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('container').appendChild(renderer.domElement);

    camera.position.z = 20; // ক্যামেরা একটু দূরে সরিয়েছি যাতে সব হার্ট দেখা যায়

    // Light
    const pointLight1 = new THREE.PointLight(0xff69b4, 1.5, 100); // গোলাপী আলো
    pointLight1.position.set(5, 5, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xff00ff, 1, 100); // বেগুনি আলো
    pointLight2.position.set(-5, -5, 10);
    scene.add(pointLight2);

    const ambientLight = new THREE.AmbientLight(0x404040, 0.8); // নরম অ্যাম্বিয়েন্ট আলো
    scene.add(ambientLight);

    // Create multiple hearts
    const heartShape = createHeartShape();
    for (let i = 0; i < NUM_HEARTS; i++) {
        const geometry = new THREE.ExtrudeGeometry( heartShape, { depth: 5, bevelEnabled: true, bevelSegments: 2, steps: 2, bevelSize: 0.5, bevelThickness: 0.5 } );
        const material = new THREE.MeshPhongMaterial( {
            color: new THREE.Color(`hsl(${Math.random() * 30 + 330}, 100%, ${60 + Math.random() * 20}%)`), // গোলাপী থেকে লালচে শেড
            shininess: 150,
            transparent: true,
            opacity: 0.8 + Math.random() * 0.2 // সামান্য স্বচ্ছতা
        });
        const heart = new THREE.Mesh( geometry, material );

        // Random positioning and scaling
        heart.position.set(
            (Math.random() - 0.5) * 40, // -20 থেকে 20 এর মধ্যে X পজিশন
            (Math.random() - 0.5) * 40, // -20 থেকে 20 এর মধ্যে Y পজিশন
            (Math.random() - 0.5) * 20 // -10 থেকে 10 এর মধ্যে Z পজিশন
        );
        const scale = 0.05 + Math.random() * 0.1; // 0.05 থেকে 0.15 এর মধ্যে স্কেল
        heart.scale.set(scale, scale, scale);

        // Random initial rotation
        heart.rotation.set(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
        );
        heart.userData.speedX = (Math.random() - 0.5) * 0.002;
        heart.userData.speedY = (Math.random() - 0.5) * 0.002;
        heart.userData.speedZ = (Math.random() - 0.5) * 0.002;

        hearts.push(heart);
        scene.add(heart);
    }

    animate();
}

function animate() {
    requestAnimationFrame(animate);

    hearts.forEach(heart => {
        // Floating animation and rotation
        heart.position.x += heart.userData.speedX;
        heart.position.y += heart.userData.speedY;
        heart.position.z += heart.userData.speedZ;

        heart.rotation.x += 0.001;
        heart.rotation.y += 0.002;

        // Reset position if it goes too far
        if (heart.position.x > 20 || heart.position.x < -20) heart.userData.speedX *= -1;
        if (heart.position.y > 20 || heart.position.y < -20) heart.userData.speedY *= -1;
        if (heart.position.z > 10 || heart.position.z < -10) heart.userData.speedZ *= -1;
    });

    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', onWindowResize);

const noButton = document.querySelector('.no-btn');
let clickCount = 0;

noButton.addEventListener('click', () => {
    clickCount++;
    if (clickCount === 1) {
        window.location.href = 'proposal_page_2.html';
    }
});

init();