// Edit gallery filenames and captions here. Titles come from index.html.
const projects = {
  "ingestible": {
    "items": [
      {
        "file": "assets/probe.mp4",
        "label": "Probe simulation",
        "caption": "A strain map shows how local deformation changes as the pointed probe moves."
      },
      {
        "file": "assets/electrodes.jpg",
        "label": "Setup photo",
        "caption": "Reference and recording electrodes in an ex vivo preparation of rat duodenum."
      }
    ]
  },
  "midsole": {
    "items": [
      {
        "file": "assets/bench.mp4",
        "label": "Compression test",
        "caption": "A 3D-printed unit cell between the plates of a testing machine."
      },
      {
        "file": "assets/compression.mp4",
        "label": "Simulation A",
        "caption": "The mesh shows how the wings of the unit cell deform under compression."
      },
      {
        "file": "assets/second-mesh.mp4",
        "label": "Simulation B",
        "caption": "A second compression model shows how deformation concentrates near the joints."
      },
      {
        "file": "assets/unit-cell.jpg",
        "label": "Unit cell",
        "caption": "Still from the compression simulation showing the mesh as the cell deforms."
      }
    ]
  },
  "adhesion": {
    "items": [
      {
        "file": "assets/adhesion.mp4",
        "label": "3D simulation",
        "caption": "A folded adhesive device displaces water as it contacts the surface."
      },
      {
        "file": "assets/section.mp4",
        "label": "Cross-section",
        "caption": "A side view of the folded device as it flattens against the substrate."
      },
      {
        "file": "assets/comparison.mp4",
        "label": "Three designs",
        "caption": "One-piece, furled and unfurled designs compared in the supplementary video from our Nature paper."
      },
      {
        "file": "assets/adhesion-model.jpg",
        "label": "Model view",
        "caption": "Still from the 3D simulation of water displacement around the adhesive."
      }
    ]
  },
  "needle": {
    "items": [
      {
        "file": "assets/steel.mp4",
        "label": "Steel needle",
        "caption": "The steel model tracks the motion of two particles in the fluid."
      },
      {
        "file": "assets/gallium.mp4",
        "label": "Liquid gallium",
        "caption": "The comparison model shows particles moving through the compliant needle."
      },
      {
        "file": "assets/needle-model.jpg",
        "label": "Mesh view",
        "caption": "Still from the steel needle simulation showing the mesh used to model the two particles."
      }
    ]
  },
  "syringe": {
    "items": [
      {
        "file": "assets/apparatus.mp4",
        "label": "Full setup",
        "caption": "A motor advances the plunger of a syringe mounted above a collection vial."
      },
      {
        "file": "assets/syringe.mp4",
        "label": "Close-up",
        "caption": "A closer look at the syringe grip and plunger during a test."
      },
      {
        "file": "assets/test-stand.jpg",
        "label": "Test stand",
        "caption": "Still from the benchtop test showing the motor, syringe and collection vial."
      }
    ]
  }
};
const select=s=>document.querySelector(s);
const dialog=select('dialog'),stage=select('.stage'),choices=select('.choices');
let project,index;
function clearPlayer(){
  const v=stage.querySelector('video');
  if(v){v.pause();v.removeAttribute('src');v.load()}
  stage.replaceChildren();
}
function show(n){
  clearPlayer();
  index=n;
  const item=project.items[n];
  const video=item.file.endsWith('.mp4');
  const media=document.createElement(video?'video':'img');
  if(video){
    media.controls=true;media.muted=true;media.playsInline=true;
    media.setAttribute('aria-label',project.title+' — '+item.label);
  }else media.alt=item.caption;
  media.setAttribute('aria-describedby','caption');
  media.src=item.file;
  stage.append(media);
  if(video)media.play().catch(()=>{});
  const caption=select('#caption');
  caption.textContent=item.caption;
  if(item.file==='assets/comparison.mp4'){
    caption.insertAdjacentHTML('beforeend',' <a href="https://doi.org/10.1038/s41586-025-09304-4" target="_blank" rel="noopener">Kang et al. (2025)</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Resized for the web.');
  }
  Array.from(choices.children).forEach((btn,i)=>btn.setAttribute('aria-pressed',String(n===i)));
}
document.querySelectorAll('[data-project]').forEach(btn=>btn.onclick=()=>{
  const key=btn.dataset.project;
  project={...projects[key], title:document.getElementById(key).querySelector('h3').textContent.trim()};
  select('#gallery-title').textContent=project.title;
  choices.replaceChildren();
  project.items.forEach((item,i)=>{
    const b=document.createElement('button');b.textContent=item.label;b.onclick=()=>show(i);choices.append(b);
  });
  dialog.showModal();show(Number(btn.dataset.index || 0));
});
select('.close').onclick=()=>dialog.close();
dialog.addEventListener('close',clearPlayer);
dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
dialog.addEventListener('keydown',event=>{
  if(event.target.closest('video')||!['ArrowLeft','ArrowRight'].includes(event.key))return;
  event.preventDefault();
  const len=project.items.length;
  show((index+(event.key==='ArrowRight'?1:-1)+len)%len);
  choices.children[index].focus();
});
