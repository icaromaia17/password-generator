function gerarSenha() {
  const letras = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numeros = "0123456789";
  const simbolos = "!@#$%^&*()_+=-:;?.";
  let caracteres = letras + numeros;

  const tamanho = parseInt(document.getElementById('tamanho').value);
  const incluirSimbolos = document.getElementById('simbolos').checked;

  if (isNaN(tamanho) || tamanho < 8 || tamanho > 12) {
    document.getElementById('resultado').innerText = " Tamanho inválido.";
    return;
  }

  if (incluirSimbolos) {
    caracteres += simbolos;
  }

  let senha = "";
  for (let i = 0; i < tamanho; i++) {
    const index = Math.floor(Math.random() * caracteres.length);
    senha += caracteres.charAt(index);
  }

  document.getElementById('resultado').innerText = " Sua senha é:\n" + senha;
}