// Edit gallery filenames and captions here. Titles come from index.html.
const projects = {
  "ingestible": {
    "items": [
      {
        "file": "assets/electrodes.jpg",
        "label": "Setup photo",
        "caption": "Reference and recording electrodes in an ex vivo preparation of rat duodenum."
      },
      {
        "file": "assets/Electrophysiology Recording.gif",
        "label": "Recording setup",
        "caption": "A closer view of the tissue and electrodes during electrophysiology recording."
      },
      {
        "file": "assets/Ex vivo auxetic design expansion.mp4",
        "label": "Ex vivo expansion",
        "caption": "The auxetic device expands during an ex vivo test."
      },
      {
        "file": "assets/All designs for mechanoreceptor project fea.png",
        "label": "Probe designs (FEA)",
        "caption": "Finite element analysis of the probe designs. Each plot uses its own colour scale for maximum principal strain."
      },
      {
        "file": "assets/probe.mp4",
        "label": "Probe simulation",
        "caption": "A strain map shows how local deformation changes as the pointed probe moves."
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
        "label": "Design comparison video",
        "caption": "One-piece, furled and unfurled designs compared in the supplementary video from our Nature paper."
      },
      {
        "file": "assets/adhesion-model.jpg",
        "label": "Model view",
        "caption": "Still from the 3D simulation of water displacement around the adhesive."
      },
      {
        "template": "remora",
        "label": "Contact comparison",
        "caption": "Compare the simulation and experiment before and after contact. Select a view to see the full image."
      },
      {
        "file": "assets/All three remora geometries.png",
        "label": "Remora designs",
        "caption": "One-piece, furled and unfurled designs with their simulated stress distributions. Each plot has its own colour scale."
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
      },
      {
        "template": "casings",
        "label": "Casing designs",
        "caption": "Compare the grip and the two views of the stepper motor housing. Select a view to see the full image."
      }
    ]
  }
};
const select = selector => document.querySelector(selector);
const dialog = select('dialog');
const stage = select('.stage');
const choices = select('.choices');
const caption = select('#caption');
let project, index;

// Each comparison is one slide. Add its individual views to the same project.
for (const data of Object.values(projects)) {
  const details = [];
  data.items.forEach((item, parent) => {
    if (!item.template) return;
    const template = document.getElementById(item.template);
    item.firstDetail = data.items.length + details.length;
    template.content.querySelectorAll('.detail').forEach(link => {
      details.push({
        file: link.getAttribute('href'),
        label: link.dataset.label,
        caption: link.querySelector('img').alt,
        parent
      });
    });
  });
  data.items.push(...details);
}

function clearPlayer() {
  const video = stage.querySelector('video');
  if (video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  stage.replaceChildren();
}

function showComparison(item) {
  const group = document.createElement('div');
  group.className = 'comparison';
  group.append(document.getElementById(item.template).content.cloneNode(true));
  group.querySelectorAll('.detail').forEach((link, offset) => {
    link.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(item.firstDetail + offset);
      choices.focus({preventScroll:true});
    };
  });
  stage.append(group);
}

function showMedia(item) {
  const video = item.file.endsWith('.mp4');
  const media = document.createElement(video ? 'video' : 'img');
  if (video) {
    media.controls = true;
    media.muted = true;
    media.playsInline = true;
    media.setAttribute('aria-label', project.title + ' — ' + item.label);
  } else {
    media.alt = item.caption;
    const link = document.createElement('a');
    link.href = item.file;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'Open full resolution';
    caption.append(' ', link);
  }
  if (item.parent !== undefined) {
    const back = document.createElement('button');
    back.type = 'button';
    back.textContent = 'Back to comparison';
    back.onclick = () => {
      show(item.parent);
      choices.focus({preventScroll:true});
    };
    caption.append(' ', back);
  }
  media.src = item.file;
  stage.append(media);
  if (video) media.play().catch(() => {});
  if (item.file === 'assets/comparison.mp4') {
    caption.insertAdjacentHTML('beforeend',' <a href="https://doi.org/10.1038/s41586-025-09304-4" target="_blank" rel="noopener">Kang et al. (2025)</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Resized for the web.');
  }
}

function show(n) {
  clearPlayer();
  index = n;
  const item = project.items[n];
  choices.value = String(n);
  select('.count').textContent = (n + 1) + ' / ' + project.items.length;
  caption.textContent = item.caption;
  if (item.template) showComparison(item);
  else showMedia(item);
  stage.scrollTop = 0;
  dialog.scrollTop = 0;
}

function step(delta) {
  const length = project.items.length;
  show((index + delta + length) % length);
}

document.querySelectorAll('[data-project]').forEach(button => {
  button.setAttribute('aria-haspopup','dialog');
  button.onclick = () => {
    const key = button.dataset.project;
    const title = document.getElementById(key).querySelector('h3').textContent.trim();
    project = { title, items: projects[key].items };
    select('#gallery-title').textContent = title;
    choices.replaceChildren();
    project.items.forEach((item, i) => {
      const option = document.createElement('option');
      option.value = String(i);
      option.textContent = item.label;
      choices.append(option);
    });
    dialog.showModal();
    show(Number(button.dataset.index || 0));
  };
});
choices.onchange = () => show(Number(choices.value));
select('.previous').onclick = () => step(-1);
select('.next').onclick = () => step(1);
select('.close').onclick = () => dialog.close();
dialog.addEventListener('close', clearPlayer);
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
});
dialog.addEventListener('keydown', event => {
  if (event.target.closest('video,select') || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const direction = event.key === 'ArrowRight' ? 1 : -1;
  if (stage.contains(event.target) || caption.contains(event.target)) select(direction === 1 ? '.next' : '.previous').focus();
  step(direction);
});
