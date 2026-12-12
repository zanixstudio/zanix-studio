const track = document.querySelector('#track');
const sound = document.querySelector('#sound');
const soundLabel = document.querySelector('#sound-label');
const status = document.querySelector('#audio-status');
track.volume = 0.55;
function reflectAudio() {
  const playing = !track.paused;
  sound.setAttribute('aria-pressed', String(playing));
  soundLabel.textContent = playing ? 'Pausar audio' : 'Activar audio';
}
sound.addEventListener('click', async () => {
  if (!track.paused) { track.pause(); return; }
  try { await track.play(); status.textContent = 'Suena Madrugada, mezcla instrumental de la sesión.'; }
  catch { status.textContent = 'No se pudo reproducir la pista. Intenta de nuevo.'; soundLabel.textContent = 'Reintentar audio'; }
});
track.addEventListener('play', reflectAudio);
track.addEventListener('pause', reflectAudio);
const shots = Array.from(document.querySelectorAll('.shot'));
const details = [
  'Eco Sur abre el filtro del sintetizador. Del primer pulso sale el ritmo de la sesión.',
  'Lía Norte entra con la sala a oscuras. Una luz cálida marca su lugar frente al micrófono.',
  'Desde el fondo de la sala, el bajo se apaga y el último acorde queda suspendido.'
];
const viewer = document.querySelector('#viewer');
const still = document.querySelector('#still');
let scene = 0;
function showScene(index) {
  scene = (index + shots.length) % shots.length;
  const source = shots[scene].querySelector('img');
  still.src = source.src;
  still.alt = source.alt;
  document.querySelector('#scene-index').textContent = 'TOMA 0' + (scene + 1) + ' / 03';
  document.querySelector('#scene-title').textContent = shots[scene].querySelector('strong').textContent;
  document.querySelector('#scene-copy').textContent = details[scene];
}
shots.forEach((shot, index) => shot.addEventListener('click', () => { showScene(index); viewer.showModal(); }));
document.querySelector('#close').addEventListener('click', () => viewer.close());
document.querySelector('#prev').addEventListener('click', () => showScene(scene - 1));
document.querySelector('#next').addEventListener('click', () => showScene(scene + 1));
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    showScene(scene + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
let startX;
still.addEventListener('touchstart', event => { startX = event.touches[0].clientX; }, {passive:true});
still.addEventListener('touchend', event => {
  const movement = event.changedTouches[0].clientX - startX;
  if (Math.abs(movement) > 55) showScene(scene + (movement < 0 ? 1 : -1));
}, {passive:true});
