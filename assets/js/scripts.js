const propiedades_venta = [
  {
    nombre: "Apartamento de lujo en zona exclusiva",
    src: "https://fotos.perfil.com/2018/09/21/trim/950/534/nueva-york-09212018-366965.jpg",
    descripcion: "Este apartamento de lujo está ubicado en una exclusiva zona residencial",
    ubicacion: "123 Luxury Lane, Prestige Suburb, CA 45678",
    habitaciones: 4,
    banos: 3,
    costo: 5000,
    smoke: false,
    pets: false,
  },
  {
    nombre: "Apartamento acogedor en la montaña",
    src: "https://cdn.bioguia.com/embed/3d0fb0142790e6b90664042cbafcb1581427139/furgoneta.jpg",
    descripcion: "Este apartamento acogedor está situado en lo alto de una montaña con impresionantes vistas",
    ubicacion: "789 Mountain Road, Summit Peaks, CA 23456",
    habitaciones: 2,
    banos: 1,
    costo: 1200,
    smoke: true,
    pets: true,
  },
  {
    nombre: "Penthouse de lujo con terraza panorámica",
    src: "https://resizer.glanacion.com/resizer/fhK-tSVag_8UGJjPMgWrspslPoU=/768x0/filters:quality(80)/cloudfront-us-east-1.images.arcpublishing.com/lanacionar/CUXVMXQE4JD5XIXX4X3PDZAVMY.jpg",
    descripcion: "Penthouse con terraza panorámica y vistas espectaculares",
    ubicacion: "567 Skyline Avenue, Skyview City, CA 56789",
    habitaciones: 3,
    banos: 2,
    costo: 4500,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Casa familiar con jardín",
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    descripcion: "Amplia casa familiar con jardín y cochera doble",
    ubicacion: "89 Green St, Suburbio Norte, CA 67890",
    habitaciones: 4,
    banos: 3,
    costo: 3800,
    smoke: false,
    pets: true,
  },
];

const propiedades_alquiler = [
  {
    nombre: "Apartamento en el centro de la ciudad",
    src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    descripcion: "Ubicado en el corazón de la ciudad, cerca de todo.",
    ubicacion: "123 Main Street, Anytown, CA 91234",
    habitaciones: 2,
    banos: 2,
    costo: 2000,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Apartamento con vista al mar",
    src: "https://images.unsplash.com/photo-1669071192880-0a94316e6e09",
    descripcion: "Este hermoso apartamento ofrece una vista impresionante al mar",
    ubicacion: "456 Ocean Avenue, Seaside Town, CA 56789",
    habitaciones: 3,
    banos: 2,
    costo: 2500,
    smoke: true,
    pets: true,
  },
  {
    nombre: "Condominio moderno en zona residencial",
    src: "https://images.unsplash.com/photo-1567496898669-ee935f5f647a",
    descripcion: "Elegante condominio moderno en una zona tranquila",
    ubicacion: "789 Calm St, Anytown, CA 91234",
    habitaciones: 2,
    banos: 1,
    costo: 2200,
    smoke: false,
    pets: false,
  },
  {
    nombre: "Loft urbano con estilo",
    src: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
    descripcion: "Loft moderno, ideal para jóvenes profesionales",
    ubicacion: "202 Downtown Ave, Metropolis, CA 45678",
    habitaciones: 1,
    banos: 1,
    costo: 1500,
    smoke: true,
    pets: false,
  },
];

function renderizarPropiedades(lista, contenedorId, limite = null) {
  const contenedor = document.getElementById(contenedorId);
  contenedor.innerHTML = "";
  const propiedades = limite ? lista.slice(0, limite) : lista;

  for (let propiedad of propiedades) {
    const html = `
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <img src="${propiedad.src}" class="card-img-top" alt="${propiedad.nombre}">
          <div class="card-body">
            <h5 class="card-title">${propiedad.nombre}</h5>
            <p>${propiedad.descripcion}</p>
            <p><i class="fas fa-map-marker-alt"></i> ${propiedad.ubicacion}</p>
            <p><i class="fas fa-bed"></i> ${propiedad.habitaciones} Habitaciones |
               <i class="fas fa-bath"></i> ${propiedad.banos} Baños</p>
            <p><i class="fas fa-dollar-sign"></i> ${propiedad.costo.toLocaleString()}</p>
            <p class="${propiedad.smoke ? 'text-success' : 'text-danger'}">
              <i class="fas ${propiedad.smoke ? 'fa-smoking' : 'fa-smoking-ban'}"></i>
              ${propiedad.smoke ? 'Permitido fumar' : 'No se permite fumar'}
            </p>
            <p class="${propiedad.pets ? 'text-success' : 'text-danger'}">
              <i class="fas ${propiedad.pets ? 'fa-paw' : 'fa-ban'}"></i>
              ${propiedad.pets ? 'Mascotas permitidas' : 'No se permiten mascotas'}
            </p>
          </div>
        </div>
      </div>`;
    contenedor.innerHTML += html;
  }
}
