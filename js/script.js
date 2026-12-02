/* ==========================================================
   Script da página Fã-clube Batman
   Calcula quantos anos o Batman tinha no ano em que a
   pessoa nasceu, usando o ano de estreia do herói (1939).
   ========================================================== */

// Ano em que o Batman apareceu pela primeira vez (Detective Comics nº 27)
const ANO_ESTREIA = 1939;

// Pega os elementos da página que vamos usar
const formulario = document.getElementById("form-idade");
const campoAno = document.getElementById("ano-nascimento");
const resultado = document.getElementById("resultado");

// Mostra uma mensagem no parágrafo de resultado.
// O "tipo" muda a classe para pintar de vermelho (erro) ou amarelo (sucesso).
function mostrarMensagem(texto, tipo) {
  resultado.textContent = texto;
  resultado.className = tipo;
}

// Roda quando a pessoa clica em "Calcular" ou aperta Enter no campo
formulario.addEventListener("submit", function (evento) {
  // Impede o formulário de recarregar a página
  evento.preventDefault();

  try {
    // Lê o que foi digitado e tira os espaços das pontas
    const textoDigitado = campoAno.value.trim();
    const anoAtual = new Date().getFullYear();

    // Campo vazio
    if (textoDigitado === "") {
      throw new Error("Digite o ano em que você nasceu.");
    }

    // Converte o texto para número
    const anoNascimento = Number(textoDigitado);

    // Não é um número inteiro (ex.: letras ou 2008.5)
    if (!Number.isInteger(anoNascimento)) {
      throw new Error("Digite um ano válido, só com números (ex.: 2008).");
    }

    // Ano no futuro ou antigo demais
    if (anoNascimento > anoAtual || anoNascimento < 1900) {
      throw new Error("Digite um ano entre 1900 e " + anoAtual + ".");
    }

    // Nasceu antes da estreia: o Batman ainda não existia
    if (anoNascimento < ANO_ESTREIA) {
      mostrarMensagem("Quando você nasceu, o Batman ainda não existia! Ele só estreou em " + ANO_ESTREIA + ".", "sucesso");
      return;
    }

    // Faz a conta e mostra o resultado
    const idadeBatman = anoNascimento - ANO_ESTREIA;

    if (idadeBatman === 0) {
      mostrarMensagem("Você nasceu no mesmo ano em que o Batman estreou!", "sucesso");
    } else {
      mostrarMensagem("Quando você nasceu, o Batman já tinha " + idadeBatman + " anos de história!", "sucesso");
    }
  } catch (erro) {
    // Qualquer problema vira uma mensagem na página, sem travar nada
    mostrarMensagem(erro.message, "erro");
    campoAno.focus();
  }
});
