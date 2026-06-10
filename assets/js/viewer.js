let viewer = null;
let THREE = null;
const input = document.getElementById('ifcInput');
const container = document.getElementById('viewerContainer');
const placeholder = document.getElementById('viewerPlaceholder');
const status = document.getElementById('viewerStatus');
const resetBtn = document.getElementById('resetCamera');

async function initViewer(){
  if(viewer) return viewer;
  status.textContent = 'Initialisation du viewer IFC...';
  const mod = await import('https://cdn.jsdelivr.net/npm/web-ifc-viewer@1.0.218/dist/ifc-viewer-api.js');
  const three = await import('https://cdn.jsdelivr.net/npm/three@0.150.1/build/three.module.js');
  THREE = three;
  viewer = new mod.IfcViewerAPI({ container, backgroundColor: new three.Color(0x0f181d) });
  viewer.IFC.setWasmPath('https://cdn.jsdelivr.net/npm/web-ifc@0.0.46/');
  viewer.axes.setAxes();
  viewer.grid.setGrid();
  window.addEventListener('resize', () => viewer.context?.resize());
  return viewer;
}

input?.addEventListener('change', async (event) => {
  const file = event.target.files?.[0];
  if(!file) return;
  try{
    const v = await initViewer();
    status.textContent = `Chargement : ${file.name} (${Math.round(file.size/1024/1024)} Mo)...`;
    placeholder.style.display = 'none';
    const url = URL.createObjectURL(file);
    const model = await v.IFC.loadIfcUrl(url, true);
    await v.shadowDropper.renderShadow(model.modelID);
    v.context.fitToFrame();
    status.textContent = `IFC chargé : ${file.name}. Vous pouvez tourner, zoomer et sélectionner la maquette.`;
  }catch(error){
    console.error(error);
    placeholder.style.display = 'flex';
    status.textContent = 'Le viewer IFC n’a pas pu charger la maquette. Testez avec Chrome/Edge et une connexion internet, ou utilisez BIM Vision en secours.';
  }
});
resetBtn?.addEventListener('click', () => {
  try{ viewer?.context.fitToFrame(); }catch(e){}
});
