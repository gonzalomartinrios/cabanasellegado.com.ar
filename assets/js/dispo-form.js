const consultarBtn = document.querySelector(".consultar-btn");
const infoOculta = document.querySelector(".info-oculta");
const continuarSVG = document.querySelector(".continuar-svg");
consultarBtn.addEventListener("click", showInfoOculta);

function showInfoOculta() {
  infoOculta.classList.toggle("hidden");
  if (continuarSVG.classList.contains("rotate-180")) {
    continuarSVG.classList.remove("transform", "rotate-180");
    consultarBtn.classList.remove("opacity-50");
  } else {
    continuarSVG.classList.add("transform", "rotate-180");
    consultarBtn.classList.add("opacity-50");
  }
}

$(document).ready(function () {
  $("#dispo-legado").validate({
    rules: {
      nombre: "required",
      email: {
        required: true,
        email: true,
      },
      llegada: "required",
      salida: "required",
      adultos: "required",
      ninios: "required",
      telefono: "required",
      mensaje: "required",
    },
  });

  $("#btnConsultar").click(function (e) {
    e.preventDefault();
    let botonEnviando = `<p>Enviando</p>
                            <svg class="transition duration-300 ease-in-out group-hover:transform group-hover:translate-x-3" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M14 5L21 12M21 12L14 19M21 12H3" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>`;
    let botonConsultar = `<p>Consultar</p>
                            <svg class="transition duration-300 ease-in-out group-hover:transform group-hover:translate-x-3" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M14 5L21 12M21 12L14 19M21 12H3" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>`;
    let form = $("#dispo-legado").serialize();
    if ($("#dispo-legado").valid()) {
      $.ajax({
          url: '/disponibilidad-email',
          type: 'POST',
          data: form,
          beforeSend: function (jqXHR, textStatus) {
              $('#btnConsultar').html(botonEnviando).attr('disabled', true);
          },
          success: function (data, textStatus, jqXHR) {
              // success callback
              if(data == 1){
                  toastr.success('Mensaje enviado', 'Gracias por su contacto');
                 //lert('Consulta enviada, muchas gracias.');
                  $('#dispo-legado')['0'].reset();
                  $('#btnConsultar').html(botonConsultar).attr('disabled', false);
                  
              }else{

                  toastr.error('Ops! error', 'No pudimos enviar tu mensaje, por favor intenta más tarde.');
                 //lert('Ops! ocurrió un error, intente más tarde.');
                  $('#btnConsultar').html(botonConsultar).attr('disabled', false);

              }
          }
      });
    }
  });


    
  toastr.options = {
            "positionClass": "toast-bottom-center",
            "closeButton": false,
            "debug": false,
            "newestOnTop": false,
            "progressBar": false,
        }
});
