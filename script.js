const space = document.querySelector(".space");

let generaciones = 0;

const intervalo = setInterval(() => {
    space.querySelectorAll(".star").forEach(star => star.remove());
    Array.from({ length: 200 }, () => {

        const star = document.createElement("div");

        star.classList.add("star");

        const size = Math.random() * 3 + 1;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;

        space.appendChild(star);

    });

    generaciones++;

    if (generaciones === 20) {
        clearInterval(intervalo);
        ShowUniverse();
    }
}, 250);

function ShowUniverse() {
    const universo = document.querySelector(".universo");

    limpiarCentro();
    crearParticulas(universo, 125);
    mostrarMensaje(universo, "Te quiero mi Maye");
    universo.classList.add("visible");
}

function limpiarCentro() {
    const vmin = Math.min(space.clientWidth, space.clientHeight) / 100;
    const angulo = 20 * Math.PI / 180;

    space.querySelectorAll(".star").forEach(star => {
        const dx = star.offsetLeft - space.clientWidth / 2;
        const dy = star.offsetTop - space.clientHeight / 2;

        // Se deshace la inclinación de la galaxia
        const x = dx * Math.cos(angulo) - dy * Math.sin(angulo);
        const y = dx * Math.sin(angulo) + dy * Math.cos(angulo);

        if (Math.hypot(x / (42 * vmin), y / (22 * vmin)) < 1) {
            star.remove();
        }
    });
}

function crearParticulas(universo, cantidad) {
    const orbitas = document.createElement("div");
    orbitas.classList.add("orbitas");

    const colores = ["#fff", "#ffd98a", "#9b7bff", "#5cc8ff"];

    for (let i = 0; i < cantidad; i++) {
        const particula = document.createElement("span");
        particula.classList.add("particula");

        const radio = 10 + Math.random() * 32;  
        const duracion = radio * 0.8;         
        const size = Math.random() * 3 + 2;

        particula.style.width = `${size}px`;
        particula.style.height = `${size}px`;
        particula.style.color = colores[i % colores.length];
        particula.style.setProperty("--radio", `${radio}vmin`);
        particula.style.animationDuration = `${duracion}s`;
        particula.style.animationDelay = `${-Math.random() * duracion}s`;

        orbitas.appendChild(particula);
    }

    universo.appendChild(orbitas);
}

function mostrarMensaje(universo, frase) {
    const mensaje = document.createElement("div");
    mensaje.classList.add("mensaje");

    [...frase].forEach((letra, i) => {
        const span = document.createElement("span");
        span.textContent = letra === " " ? "\u00A0" : letra;
        span.style.setProperty("--i", i);

        // "Maye" resalta en rosa
        if (i >= frase.length - 4) span.classList.add("maye");

        mensaje.appendChild(span);
    });

    universo.appendChild(mensaje);
}


const musica = new Audio("musica/back.mp3");
musica.loop = true;
musica.volume = 0.4;

function reproducirMusica() {
    musica.play().then(() => {
        document.removeEventListener("click", reproducirMusica);
        document.removeEventListener("keydown", reproducirMusica);
    }).catch(() => {});
}

document.addEventListener("click", reproducirMusica);
document.addEventListener("keydown", reproducirMusica);
reproducirMusica();