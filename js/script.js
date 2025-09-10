// Parallax con JS
window.addEventListener("scroll", function() {
  let heroJs = document.querySelector(".hero-js");
  if (heroJs) {
    let offset = window.pageYOffset;
    heroJs.style.backgroundPositionY = offset * 0.6 + "px";
  }
});

// Tarjetas dinámicas
const elementos = document.querySelector("#elementos");

function crearimagen(event) {
  elementos.innerHTML = "";
  for (let i = 0; i < event.target.value; i++) {
    const card = document.createElement("div");
    card.classList.add("card");

    const imagen = new Image();
    imagen.src = "recursos/melody y kuromi.webp";
    imagen.classList.add("card-img");

    const cardContent = document.createElement("div");
    cardContent.classList.add("card-content");

    const titulo = document.createElement("h2");
    titulo.textContent = "Serie de Netflix";

    const descripcion = document.createElement("p");
    descripcion.textContent = "Disfruta la ternura de Melody en su nueva serie junto a Kuromi en Melody & Kuromi en Netflix";

   const boton = document.createElement("a");
    boton.textContent = "Explorar Más";
    boton.classList.add("btn");
    boton.href = "https://www.netflix.com"; // <-- aquí tu link
    boton.target = "_blank"; // abre en nueva pestaña (opcional)


    cardContent.appendChild(titulo);
    cardContent.appendChild(descripcion);
    cardContent.appendChild(boton);

    card.appendChild(imagen);
    card.appendChild(cardContent);

    elementos.appendChild(card);
  }
}
