const msg = document.getElementById('viewer-msg');
async function startIFC(){
  try{
    const THREE = await import('https://unpkg.com/three@0.152.2/build/three.module.js');
    const { OrbitControls } = await import('https://unpkg.com/three@0.152.2/examples/jsm/controls/OrbitControls.js');
    const { IFCLoader } = await import('https://unpkg.com/web-ifc-three@0.0.126/IFCLoader.js');
    const canvas = document.getElementById('ifc-canvas');
    const scene = new THREE.Scene(); scene.background = new THREE.Color(0x111820);
    const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth/canvas.clientHeight, .1, 10000); camera.position.set(45,35,45);
    const renderer = new THREE.WebGLRenderer({canvas, antialias:true}); renderer.setSize(canvas.clientWidth, canvas.clientHeight); renderer.setPixelRatio(Math.min(devicePixelRatio,2));
    const controls = new OrbitControls(camera, renderer.domElement); controls.enableDamping = true;
    scene.add(new THREE.AmbientLight(0xffffff,.8)); const light = new THREE.DirectionalLight(0xffffff,1); light.position.set(30,40,20); scene.add(light);
    const grid = new THREE.GridHelper(120,60); scene.add(grid);
    const loader = new IFCLoader(); loader.ifcManager.setWasmPath('https://unpkg.com/web-ifc@0.0.43/');
    loader.load('assets/model/model.ifc',(model)=>{scene.add(model); msg.textContent='Maquette chargée — clic gauche pour tourner, molette pour zoomer.';},undefined,(e)=>{throw e});
    addEventListener('resize',()=>{camera.aspect=canvas.clientWidth/canvas.clientHeight;camera.updateProjectionMatrix();renderer.setSize(canvas.clientWidth,canvas.clientHeight)});
    function animate(){requestAnimationFrame(animate);controls.update();renderer.render(scene,camera)} animate();
  }catch(e){console.error(e); msg.innerHTML="Viewer non chargé ici. Héberge le dossier en ligne et garde le bouton de téléchargement IFC.";}
}
startIFC();
