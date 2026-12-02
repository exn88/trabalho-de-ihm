const carrossel = document.querySelector('.carrossel');
const grupo = document.querySelector('.grupo');

// clona o conteudo do grupo para que o carrossel seja infinito
const clone = grupo.cloneNode(true);

carrossel.appendChild(clone);

//permite que o carrossel seja rolado com a roda do mouse
carrossel.addEventListener('wheel', (evento) => {
    evento.preventDefault();

    carrossel.scrollLeft += evento.deltaY;
}, { passive: false });

// faz com que o carrossel seja infinito, quando o scroll chega no final ele volta para o inicio
carrossel.addEventListener('scroll', () => {

    const largura_grupo = grupo.offsetWidth;

    if (carrossel.scrollLeft >= largura_grupo) {
        carrossel.scrollLeft -= largura_grupo;
    }

});