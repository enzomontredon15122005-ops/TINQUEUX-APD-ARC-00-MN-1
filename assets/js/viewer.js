import * as THREE from 'https://unpkg.com/three@0.128.0/build/three.module.js';
import { OrbitControls } from 'https://unpkg.com/three@0.128.0/examples/jsm/controls/OrbitControls.js';
import { IFCLoader } from 'https://unpkg.com/web-ifc-three@0.0.126/IFCLoader.js';

const canvas = document.getElementById('ifcCanvas');
const msg = document.getElementById('viewerMessage');
const loadBtn = document.getElementById('loadIfc');
const resetBtn = document.getElementById('resetCamera');
let scene, camera, renderer, controls, model;

function init(){
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x111b22);
  const w = canvas.clientWidth || canvas.parentElement.clientWidth;
  const h = canvas.clientHeight || canvas.parentElement.clientHeight;
  camera = new THREE.PerspectiveCamera(55, w/h, 0.1, 5000);
  camera.position.set(45,35,45);
  renderer = new THREE.WebGLRenderer({canvas, antialias:true});
  renderer.setSize(w,h,false);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  scene.add(new THREE.AmbientLight(0xffffff,.65));
  const sun = new THREE.DirectionalLight(0xffffff,1.2); sun.position.set(50,80,30); scene.add(sun);
  const grid = new THREE.GridHelper(120, 40, 0x6f7f86, 0x26343b); scene.add(grid);
  window.addEventListener('resize', resize);
  animate();
}
function resize(){
  const w = canvas.parentElement.clientWidth, h = canvas.parentElement.clientHeight;
  camera.aspect = w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h,false);
}
function animate(){requestAnimationFrame(animate); controls?.update(); renderer?.render(scene,camera)}
function frame(obj){
  const box = new THREE.Box3().setFromObject(obj); const size = box.getSize(new THREE.Vector3()).length(); const center = box.getCenter(new THREE.Vector3());
  controls.target.copy(center); camera.position.copy(center).add(new THREE.Vector3(size*.45,size*.32,size*.45)); camera.near=size/100; camera.far=size*10; camera.updateProjectionMatrix(); controls.update();
}
async function loadIFC(){
  try{
    loadBtn.disabled=true; msg.textContent='Chargement de la maquette IFC...';
    if(!scene) init();
    const loader = new IFCLoader();
    loader.ifcManager.setWasmPath('https://unpkg.com/web-ifc@0.0.44/');
    loader.load('bim/maquette.ifc', (ifcModel)=>{
      model=ifcModel; scene.add(model); frame(model); msg.textContent='IFC chargé : molette = zoom, clic gauche = rotation.';
    }, (e)=>{
      if(e.total) msg.textContent = `Chargement IFC : ${Math.round(e.loaded/e.total*100)}%`;
    }, (err)=>{ console.error(err); msg.textContent='Erreur viewer IFC. Télécharge l’IFC ou teste sur Netlify.'; loadBtn.disabled=false; });
  }catch(e){console.error(e); msg.textContent='Le viewer IFC n’a pas pu démarrer.'; loadBtn.disabled=false;}
}
loadBtn?.addEventListener('click', loadIFC);
resetBtn?.addEventListener('click', ()=>{ if(model) frame(model); });
init();
