const imagens = document.querySelectorAll(".carrossel img");
let idimg = 0;
let intervalo;

/* Troca a imagem ativa */
function trocarimg(id) {
    imagens.forEach(img => img.classList.remove("ativa"));
    imagens[id].classList.add("ativa");
}

/* Avançar */
function avancar() {
    idimg = (idimg + 1) % imagens.length;
    trocarimg(idimg);
    reiniciarAuto();
}

/* Retroceder */
function retroceder() {
    idimg = (idimg - 1 + imagens.length) % imagens.length;
    trocarimg(idimg);
    reiniciarAuto();
}

/* Automático */
function iniciarAuto() {
    intervalo = setInterval(() => {
        idimg = (idimg + 1) % imagens.length;
        trocarimg(idimg);
    }, 4000);
}

/* Reinicia o tempo ao clicar */
function reiniciarAuto() {
    clearInterval(intervalo);
    iniciarAuto();
}

/* Inicia quando a página carrega */
iniciarAuto();