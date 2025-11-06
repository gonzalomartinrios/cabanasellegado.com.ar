var openmodal = document.querySelectorAll('.modal-open')
for (var i = 0; i < openmodal.length; i++) {
  openmodal[i].addEventListener('click', function(event){
    event.preventDefault()
    toggleModal()
  })
}

const overlay = document.querySelector('.modal-overlay')
overlay.addEventListener('click', toggleModal)

var closemodal = document.querySelectorAll('.modal-close')
for (var i = 0; i < closemodal.length; i++) {
  closemodal[i].addEventListener('click', toggleModal)
}

document.onkeydown = function(evt) {
  evt = evt || window.event
  var isEscape = false
  if ("key" in evt) {
    isEscape = (evt.key === "Escape" || evt.key === "Esc")
  } else {
    isEscape = (evt.keyCode === 27)
  }
  if (isEscape && document.body.classList.contains('modal-active')) {
    toggleModal()
  }
};
const formCheckIn = document.querySelector('.form-check-in');
const formCheckOut = document.querySelector('.form-check-out');
const formAdultos = document.querySelector('.form-adultos');
const formNinios = document.querySelector('.form-ninios');
const modalCheckIn = document.querySelector('.modal-check-in');
const modalCheckOut = document.querySelector('.modal-check-out');
const modalAdultos = document.querySelector('.modal-adultos');
const modalNinios = document.querySelector('.modal-ninios');

function toggleModal () {
  const body = document.querySelector('body')
  const modal = document.querySelector('.modal')
  modal.classList.toggle('opacity-0')
  modal.classList.toggle('pointer-events-none')
  body.classList.toggle('modal-active')
  
  changeValues(e);
}
formCheckIn.addEventListener('change', ()=>{
    modalCheckIn.value = formCheckIn.value
});
formCheckOut.addEventListener('change', ()=>{
    modalCheckOut.value = formCheckOut.value
});
formAdultos.addEventListener('input', ()=>{
    modalAdultos.value = formAdultos.value
});
formNinios.addEventListener('input', ()=>{
    modalNinios.value = formNinios.value
});
