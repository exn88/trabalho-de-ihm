//codigo responsavel pela mudança de conteudo do aquivo detalhes.html, quando o usuario clica em ver detalhes de um produto similar

const nomeProduto = document.getElementById('nome-produto');
const descricaoProduto = document.getElementById('descricao-produto');
const imagemProduto = document.getElementById('imagem');
const precoProduto = document.getElementById('preco-produto');

const produtos = {
    1: {
        nome: "Nike Air Max 666",
        preco: "R$ 677,90",
        descricao: "O Nike Air Max 666 é um tênis de corrida de alta performance, projetado para oferecer conforto e suporte durante atividades físicas intensas. Com tecnologia de amortecimento avançada, ele proporciona uma experiência de corrida suave e responsiva. Seu design moderno e elegante combina estilo e funcionalidade, tornando-o ideal tanto para atletas quanto para entusiastas do fitness.",
        imagem: "../img/Imagem.png"
    },
    2: {
        nome: 'Nike Pegue o Gato vá',
        preco: 'R$ 565,12',
        descricao: 'O Nike Pegue o Gato vá é um tênis de corrida que combina estilo e funcionalidade. Seu design moderno e elegante torna-o ideal para atletas e entusiastas do fitness.',
        imagem: "../img/imagem2.png"
    },
    3: {
        nome: 'Nike Air Force 67 Low',
        preco: 'R$ 949,90',
        descricao: 'O Nike Air Force 67 Low é um tênis clássico que combina estilo e conforto. Seu design icônico e a tecnologia de amortecimento oferecem uma experiência de uso excepcional.',
        imagem: '../img/imagem3.png'
    },
    4: {
        nome: 'Nike Roblox',
        preco: 'R$ 263,15',
        descricao: 'O Nike Roblox é um tênis de corrida que combina estilo e funcionalidade. Seu design moderno e elegante torna-o ideal para atletas e entusiastas do fitness.',
        imagem: "../img/imagem4.png"
    }
}

let opcao = new URLSearchParams(window.location.search).get('id');
nomeProduto.textContent=produtos[opcao].nome;
descricaoProduto.textContent=produtos[opcao].descricao;
imagemProduto.src=produtos[opcao].imagem;
precoProduto.textContent=produtos[opcao].preco;