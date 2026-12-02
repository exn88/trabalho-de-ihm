const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

  let nome = document.getElementById("nome").value;
  let email = document.getElementById("email").value;
  let mensagem = document.getElementById("mensagem").value;

  let erro = document.getElementById("erro");

  if (nome.trim() && email.trim() && mensagem.trim()) {
      erro.textContent = "";
      alert("Mensagem enviada com sucesso!");
  } else {
    erro.textContent = "Por favor, preencha todos os campos antes de enviar a mensagem.";
  }
});

document.querySelectorAll("#nome, #email, #mensagem").forEach(function(campo) {
    campo.addEventListener("input", function() {
        document.getElementById("erro").textContent = "";
    });
});