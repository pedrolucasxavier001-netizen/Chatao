// Atualiza o ano no rodapé automaticamente
const ano = document.getElementById("ano");
if (ano) ano.textContent = new Date().getFullYear();
