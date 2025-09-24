import * as THREE from 'three';

let scene, camera, renderer, hearts = [], stars;
const NUM_HEARTS = 5; // Less hearts for a subtle effect
const NUM_STARS = 1000;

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
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('animation-container').appendChild(renderer.domElement);

    camera.position.z = 20;

    // Lights adapted for a lighter background
    const pointLight = new THREE.PointLight(0xffccdd, 1.0, 100); // Softer pink light
    pointLight.position.set(0, 0, 15);
    scene.add(pointLight);

    const ambientLight = new THREE.AmbientLight(0xaaaaaa, 0.5); // Slightly stronger ambient light
    scene.add(ambientLight);

    // Hearts
    const heartShape = createHeartShape();
    for (let i = 0; i < NUM_HEARTS; i++) {
        const geometry = new THREE.ExtrudeGeometry( heartShape, { depth: 2, bevelEnabled: true, bevelSegments: 1, steps: 1, bevelSize: 0.2, bevelThickness: 0.2 } );
        const material = new THREE.MeshPhongMaterial( {
            color: new THREE.Color(`hsl(${Math.random() * 30 + 330}, 80%, ${70 + Math.random() * 10}%)`), // Brighter pink/red
            shininess: 100,
            transparent: true,
            opacity: 0.7 + Math.random() * 0.1
        });
        const heart = new THREE.Mesh( geometry, material );

        heart.position.set(
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 10
        );
        const scale = 0.03 + Math.random() * 0.05; // Smaller hearts
        heart.scale.set(scale, scale, scale);

        heart.rotation.set(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
        );
        heart.userData.speedX = (Math.random() - 0.5) * 0.001;
        heart.userData.speedY = (Math.random() - 0.5) * 0.001;
        heart.userData.speedZ = (Math.random() - 0.5) * 0.001;

        hearts.push(heart);
        scene.add(heart);
    }

    // Stars/Galaxy design
    const starGeometry = new THREE.BufferGeometry();
    const starVertices = [];
    const starColors = [];
    const starColor = new THREE.Color();

    for (let i = 0; i < NUM_STARS; i++) {
        const x = (Math.random() - 0.5) * 100;
        const y = (Math.random() - 0.5) * 100;
        const z = (Math.random() - 0.5) * 100;
        starVertices.push(x, y, z);

        // Mix of white, light pink, and light yellow for stars
        starColor.setHSL(Math.random() * 0.1 + 0.9, Math.random() * 0.2 + 0.8, Math.random() * 0.2 + 0.8); // Mostly white/pinkish
        starColors.push(starColor.r, starColor.g, starColor.b);
    }
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    starGeometry.setAttribute('color', new THREE.Float32BufferAttribute(starColors, 3));

    const starMaterial = new THREE.PointsMaterial({
        size: 0.1 + Math.random() * 0.2, // Small varying sizes
        vertexColors: true,
        transparent: true,
        opacity: 0.6 + Math.random() * 0.4 // Varying opacity
    });
    stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    animate();
}

function animate() {
    requestAnimationFrame(animate);

    hearts.forEach(heart => {
        heart.position.x += heart.userData.speedX;
        heart.position.y += heart.userData.speedY;
        heart.position.z += heart.userData.speedZ;

        heart.rotation.x += 0.001;
        heart.rotation.y += 0.001;

        // Loop hearts if they go off screen
        if (heart.position.x > 15) heart.position.x = -15;
        if (heart.position.x < -15) heart.position.x = 15;
        if (heart.position.y > 15) heart.position.y = -15;
        if (heart.position.y < -15) heart.position.y = 15;
        if (heart.position.z > 10) heart.position.z = -10;
        if (heart.position.z < -10) heart.position.z = 10;
    });

    stars.rotation.x += 0.0001;
    stars.rotation.y += 0.0002;

    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', onWindowResize);

init();