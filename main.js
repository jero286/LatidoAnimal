function openModal() {
  document.getElementById("modalOverlay").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("active");
  document.body.style.overflow = "";
}

function closeModalOnOverlay(e) {
  if (e.target === document.getElementById("modalOverlay")) closeModal();
}

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeModal();
});

function validarFormulario() {
  const nombre = document.querySelector('#modalOverlay input[type="text"]');
  const email = document.querySelector('#modalOverlay input[type="email"]');
  const mascota = document.querySelector("#modalOverlay select");
  const mensaje = document.querySelector("#modalOverlay textarea");

  const campos = [nombre, email, mascota, mensaje];
  let valido = true;

  campos.forEach((campo) => {
    if (!campo.value.trim()) {
      campo.style.borderColor = "#F4845F";
      valido = false;
    } else {
      campo.style.borderColor = "";
    }
  });
}

const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger) {
  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });
}
