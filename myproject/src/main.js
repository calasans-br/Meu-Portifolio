import './style.css'
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );
const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector('#bg'),
})
renderer.setPixelRatio( window.devicePixelRatio );
renderer.setSize( window.innerWidth, window.innerHeight);
camera.position.setZ(30);

renderer.render(scene, camera);

const geometry = new THREE.BoxGeometry( 10, 10, 10 );
const material = new THREE.MeshBasicMaterial( { color: 0xFFFFFF, wireframe: true } );
const torus = new THREE.Mesh( geometry, material );

scene.add(torus);

const pointLight = new THREE.PointLight(0xffffff); 
pointLight.position.set(5,5,5);

const ambientLight = new THREE.AmbientLight(0xffffff);
scene.add(pointLight, ambientLight);

const controls = new OrbitControls(camera, renderer.domElement);

controls.mouseButtons = {
  LEFT: null,   // continua funcionando normal
  MIDDLE: THREE.MOUSE.DOLLY,  // zoom na bolinha do meio
  RIGHT:THREE.MOUSE.ROTATE             // desabilita o botão direito
};

controls.minDistance = 20;  // quão perto pode chegar
controls.maxDistance = 60; // quão longe pode ir

// Array para guardar as estrelas
const stars = [];

function animate() {
  requestAnimationFrame( animate );
  renderer.render( scene, camera );

  torus.rotation.x += 0.003;
  torus.rotation.y += 0.004;
  torus.rotation.z += 0.003;

  // sapecagem serelepe pra funfar a animação das estrelas
  stars.forEach((star) => {
    const flicker = Math.random();

    if (flicker > 0.985) {
      // pisca pisca
      star.material.emissiveIntensity = 2.5;
    } else {
      // safadeza de diminuir o brilho
      star.material.emissiveIntensity *= 0.95;
      if (star.material.emissiveIntensity < 0.1) {
        star.material.emissiveIntensity = 0.1;
      }
    }
  });

const distance = 200; // distância mínima do centro
const spread = 1000;  // quão longe pode ir

// posição aleatória no fundo
let x = THREE.MathUtils.randFloatSpread(spread);
let y = THREE.MathUtils.randFloatSpread(spread);
let z = THREE.MathUtils.randFloatSpread(spread);

// sem ficar no centro
if (Math.abs(x) < distance) x += distance * Math.sign(x);
if (Math.abs(y) < distance) y += distance * Math.sign(y);
if (Math.abs(z) < distance) z += distance * Math.sign(z);

star.position.set(x, y, z);


  controls.update();
}



window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});

function addstars() {
  const geometry = new THREE.SphereGeometry(0.25, 24, 24);
  const material = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 0
  });
  const star = new THREE.Mesh(geometry, material);

  const [x, y, z] = Array(3).fill().map(() => THREE.MathUtils.randFloatSpread(100));
  star.position.set(x, y, z);

  scene.add(star);
  stars.push(star);
}

Array(200).fill().forEach(addstars);

animate();

// Mapa de textura

const cubaozao = new THREE.TextureLoader().load('https://threejs.org/examples/textures/crate.gif');


const cubao = new THREE.Mesh(
  new THREE.BoxGeometry(3,3,3),
  new THREE.MeshBasicMaterial({
    map: new THREE.TextureLoader().load('https://threejs.org/examples/textures/crate.gif')
  })
);

document.body.onscroll = moveCamera;
moveCamera();