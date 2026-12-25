(()=>{const legacy={poetry:'poetry.html',research:'research.html',writing:'research.html',teaching:'research.html',fieldwork:'fieldwork.html','criminal-case':'criminal-case.html',archive:'criminal-case.html',bio:'bio.html',cv:'bio.html',contact:'bio.html'};const hash=location.hash.slice(1);if((location.pathname.endsWith('/')||location.pathname.endsWith('/index.html'))&&Object.prototype.hasOwnProperty.call(legacy,hash)){location.replace(legacy[hash]);return;}const d=document.getElementById('image-preview');if(!d)return;const image=d.querySelector('img'),cap=d.querySelector('.preview-caption'),close=d.querySelector('.preview-close'),zoom=d.querySelector('.preview-zoom');
// Panel coordinates in the original WebPs, excluding the printed white gutters.
const panels = {
  'gabapentin-everyday-use.webp': {width: 850, height: 852, starts: [18, 909]},
  'gabapentin-aesthetics.webp': {width: 630, height: 758, starts: [16, 677, 1338]}
};

function framePanels(img) {
  const bounds = panels[img.src.split('/').pop()];
  if (!bounds) return;
  const {width, height, starts} = bounds;
  const strip = document.createElement('span');
  strip.className = 'photo-strip';
  strip.style.setProperty('--actual-width', width * starts.length + 'px');
  strip.style.setProperty('--strip-ratio', width * starts.length / height);
  strip.style.setProperty('--source', img.getAttribute('width'));
  strip.style.setProperty('--panel', width);
  img.replaceWith(strip);
  starts.forEach((x, index) => {
    const pane = document.createElement('span');
    pane.style.setProperty('--start', x);
    const photo = index ? img.cloneNode() : img;
    if (index) photo.alt = '';
    pane.append(photo);
    strip.append(pane);
  });
}

document.querySelectorAll('.fieldwork-gallery img').forEach(framePanels);

let trigger;
document.querySelectorAll('#fieldwork .fieldwork-enlarge').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    trigger = link;
    const src = link.querySelector('img');
    const strip = link.querySelector('.photo-strip');
    if (strip) {
      const preview = strip.cloneNode(true);
      preview.querySelectorAll('img').forEach(img => img.loading = 'eager');
      image.replaceWith(preview);
    } else {
      image.src = link.href;
      image.alt = src.alt;
    }
    cap.textContent = link.closest('figure')?.querySelector('figcaption')?.textContent || src.alt;
    d.classList.remove('zoomed');
    zoom.textContent = 'Actual size';
    zoom.setAttribute('aria-pressed', 'false');
    d.showModal();
    document.body.classList.add('preview-open');
    close.focus();
  });
});
close.addEventListener('click', () => d.close());
d.addEventListener('close', () => {
  document.body.classList.remove('preview-open');
  d.querySelector('.photo-strip')?.replaceWith(image);
  image.removeAttribute('src');
  trigger?.focus({preventScroll:true});
});
zoom.addEventListener('click',()=>{const on=d.classList.toggle('zoomed');zoom.textContent=on?'Fit to screen':'Actual size';zoom.setAttribute('aria-pressed',String(on));if(!on)d.scrollTo(0,0);});d.addEventListener('click',e=>{if(e.target===d||e.target.classList.contains('preview-layout'))d.close();});})();