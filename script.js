// Coloque aqui o caminho das imagens dos seus tênis
const imagens = [
    "img/shoes.png",
    "img/Imagem.png",
    "img/imagem2.png",
    "img/imagem3.png",
    "img/imagem4.png",
];

let indiceAtual = 0;

const shoeImage = document.getElementById("shoeImage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function trocarImagem(novoIndice) {
    shoeImage.style.opacity = 0;

    setTimeout(() => {
        indiceAtual = novoIndice;
        shoeImage.src = imagens[indiceAtual];
        shoeImage.style.opacity = 1;
    }, 200);
}

nextBtn.addEventListener("click", () => {
    let proximo = indiceAtual + 1;
    if (proximo >= imagens.length) {
        proximo = 0;
    }
    trocarImagem(proximo);
});

prevBtn.addEventListener("click", () => {
    let anterior = indiceAtual - 1;
    if (anterior < 0) {
        anterior = imagens.length - 1;
    }
    trocarImagem(anterior);
});
