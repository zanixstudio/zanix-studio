const views = [
  {image:'galeria.jpg', alt:'Galería cubierta junto al patio', room:'Galería de entrada', title:'La llegada.', story:'Desde el zaguán se ve el olivo antes que la sala. La galería da sombra al recorrido de entrada.'},
  {image:'patio.jpg', alt:'Olivo en el patio central de piedra', room:'Patio central', title:'La pausa.', story:'El olivo abre una pausa entre habitaciones. Desde el patio se ve la casa de lado a lado y se puede elegir por dónde continuar.'},
  {image:'sala.jpg', alt:'Luz cálida de la tarde en el interior de la sala', room:'Sala de estar', title:'La luz.', story:'Por la tarde, la luz roza el muro de piedra de la sala. Su textura cambia mientras el sofá permanece a la sombra.'}
];
const buttons = document.querySelectorAll('[data-view]');
for (const button of buttons) button.addEventListener('click', () => {
  const view = views[Number(button.dataset.view)];
  const image = document.querySelector('#study-img');
  image.src = view.image;
  image.alt = view.alt;
  document.querySelector('#stage').textContent = view.room.toUpperCase();
  document.querySelector('#study-title').textContent = view.title;
  document.querySelector('#story').textContent = view.story;
  buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
});
