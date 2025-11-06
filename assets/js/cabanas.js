function cargarDatos() {
	fetch('./assets/json/datos.json')
		.then((respuesta) => respuesta.json())

		.then((datos) => {
			console.log(datos);

			// imprimir en el html
			mostrarDatos(datos);
		});
}

cargarDatos();

function mostrarDatos(datos) {
	const { cabanas } = datos;
	const divCards = document.querySelector('#nuestras-cabanas-cards');

	cabanas.forEach((obj) => {
		const {
			nombreCabana,
			valor,
			img,
			mts,
			habitaciones,
			cama1,
			cama2,
			cama3,
			link,
		} = obj;
		const div = document.createElement('div');
		div.classList.add('card-cabana', 'shadow-lg', 'hover:shadow-xl', 'lg:col-span-1');

		const contenido = ` 

		<div class="grid mt-10 gap-x-12 grid-cols-5 md:grid-cols-8 md:gap-x-6 lg:gap-x-16 max-w-md mx-auto md:max-w-full overflow-hidden">
			<div class="col-span-5 md:col-span-4 overflow-hidden">
				<img
					class="w-full h-48 md:h-64 object-cover"
					style="width: 435px; height: 308px;"
					src="/assets/img/${img}.jpg"
					alt="cabaña legado 1"
				/>
			</div>
			<div class="col-span-5 md:col-span-4 lg:self-center mt-4">
				<a href="/nuestras-cabanas/${link}" class="mb-8 text-3xl text-left h2 md:mb-4 md:text-4xl md:mt-0 hover:text-cyan transition duration-200 linear">
					${nombreCabana}
				</a>
				<!-- <p class="mb-6 text-sm text-left md:mb-2 h3 md:text-sm">
					Desde ${valor}/noche
				</p> -->
				<div class="grid gap-2 md:gap-6 grid-cols-2 lg:grid-cols-3 px-4">
					<div class="flex items-center space-x-5 md:space-x-2 md:col-span-1">
						<img
						class="w-12"
						src="/assets/img/svg/arrows.svg"
						alt="icono flechas"
						/>

						<p class="lg:text-xs">${mts} m<sup>2</sup></p>
					</div>

					<div class="flex items-center space-x-5 md:space-x-2 md:col-span-1 lg:col-span-2">
						<img
						class="w-12"
						src="/assets/img/svg/room-key.svg"
						alt="icono llaves"
						/>

						<p class="lg:text-xs">${habitaciones}</p>
					</div>
					<div class="flex items-center space-x-5 md:space-x-2 col-span-5 lg:col-span-3 md:h-20">
						<img
						class="w-12"
						src="/assets/img/svg/bed.svg"
						alt="icono camas"
						/>
						<p class="lg:text-xs">
							<span>${cama1}</span><span class="block">${cama2} ${cama3}</span>
						</p>
					</div>
				</div>
				<a
					href="/nuestras-cabanas/${link}"
					class="flex items-center text-sm mt-12 group space-x-4 md:mt-4 md:col-span-1"
				>
					<p class="text-sm tracking-wide font-bold uppercase">
						Descripción
					</p>
					<svg
						class="transition duration-300 ease-in-out group-hover:transform group-hover:translate-x-3"
						width="28"
						height="14"
						viewBox="0 0 28 14"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
						class="w-6"
					>
						<path
							d="M20.8725 1.46802L26.187 6.78247M26.187 6.78247L20.8725 12.0969M26.187 6.78247H2.27197"
							stroke="#3F3F46"
							stroke-width="2.65722"
							stroke-linecap="round"
							stroke-linejoin="round"
						/>
					</svg>
				</a>
			</div>
		</div>	
	`;
		div.innerHTML = contenido;

		divCards.appendChild(div);
	});


	//insertar el contenido
}
