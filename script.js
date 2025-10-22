// Contador de vagas acabando
let vagas = 15;
const contador = document.getElementById("contador-vagas");

if (contador) {
  const reduzirVagas = setInterval(() => {
    vagas--;
    contador.textContent = vagas;

    if (vagas <= 3) contador.style.color = "#ff0000";
    if (vagas <= 0) {
      contador.textContent = "0";
      clearInterval(reduzirVagas);
      document.getElementById("vagas-restantes").textContent =
        "As últimas vagas se esgotaram! 😱";
    }
  }, 60000); // reduz 1 vaga a cada 60 segundos
}
// Efeito Parallax suave no hero
window.addEventListener("scroll", function () {
  const heroImg = document.querySelector(".hero-img");
  if (heroImg) {
    const offset = window.pageYOffset;
    heroImg.style.transform = `translateY(${offset * 0.3}px)`; // movimento leve
  }
});





