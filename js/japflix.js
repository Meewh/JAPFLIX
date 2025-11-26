let movies = [];

document.addEventListener("DOMContentLoaded", async () => {
    const res = await fetch("https://japceibal.github.io/japflix_api/movies-data.json");
    movies = await res.json();
});

const inputBuscar = document.getElementById("inputBuscar");
const btnBuscar = document.getElementById("btnBuscar");
const lista = document.getElementById("lista");

// Estrellas
function generarEstrellas(vote) {
    const estrellas = Math.round(vote / 2); // De 0 a 10 → a 0 a 5 estrellas
    let html = "";

    for (let i = 1; i <= 5; i++) {
        html += i <= estrellas
            ? `<span class="fa fa-star checked"></span>`
            : `<span class="fa fa-star"></span>`;
    }
    return html;
}

btnBuscar.addEventListener("click", () => {
    const texto = inputBuscar.value.trim().toLowerCase();
    lista.innerHTML = "";

    if (texto === "") return;

    const resultados = movies.filter(p =>
        p.title.toLowerCase().includes(texto) ||
        p.tagline.toLowerCase().includes(texto) ||
        p.overview.toLowerCase().includes(texto) ||
        p.genres.some(g => g.name.toLowerCase().includes(texto))
    );

    mostrarLista(resultados);
});

function mostrarLista(arr) {
    lista.innerHTML = "";

    arr.forEach(pelicula => {
        const li = document.createElement("li");
        li.classList.add("list-group-item", "bg-dark", "text-white", "border-secondary");
        li.style.cursor = "pointer";

        li.innerHTML = `
      <h5>${pelicula.title}</h5>
      <small>${pelicula.tagline}</small><br>
      <div>${generarEstrellas(pelicula.vote_average)}</div>
    `;

        // para abrir 
        li.addEventListener("click", () => mostrarOffcanvas(pelicula));

        lista.appendChild(li);
    });
}


// crear offcanvas dinamicamente
function mostrarOffcanvas(pelicula) {
    // borrar si ya existe un offcanvas viejo
    const existente = document.getElementById("offcanvasDetalle");
    if (existente) existente.remove();
    // crear offcanvas
    const offcanvas = document.createElement("div");
    offcanvas.className = "offcanvas offcanvas-top text-bg-dark";
    offcanvas.id = "offcanvasDetalle";
    offcanvas.tabIndex = -1;
    offcanvas.style.height = "60vh";
    // datos 
    const year = pelicula.release_date.split("-")[0];
    const runtime = pelicula.runtime + " min";
    const budget = "$ " + pelicula.budget.toLocaleString();
    const revenue = "$ " + pelicula.revenue.toLocaleString();

    offcanvas.innerHTML = `
    <div class="offcanvas-header">
      <h3 class="offcanvas-title">${pelicula.title}</h3>
      <button type="button" class="btn-close btn-close-white" data-bs-dismiss="offcanvas"></button>
    </div>
    <div class="offcanvas-body">
      <p>${pelicula.overview}</p>

      <h6>Géneros:</h6>
      <ul>
        ${pelicula.genres.map(g => `<li>${g.name}</li>`).join("")}
      </ul>

      <div class="dropdown mt-3">
        <button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
          Más información
        </button>
        <ul class="dropdown-menu dropdown-menu-dark">
          <li class="dropdown-item">Año: ${year}</li>
          <li class="dropdown-item">Duración: ${runtime}</li>
          <li class="dropdown-item">Presupuesto: ${budget}</li>
          <li class="dropdown-item">Ganancias: ${revenue}</li>
        </ul>
      </div>
    </div>
  `;

    document.body.appendChild(offcanvas);
    const bsOffcanvas = new bootstrap.Offcanvas(offcanvas);
    bsOffcanvas.show();
}
