alert("Olá! Bem Vindo ao jogo do Número Secreto");
let chute;
let numeroMaximo = parseInt(prompt("Digite o número máximo para o jogo"));
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);
let contador = 0;
let palavraTentativa;

while (chute != numeroSecreto) {
    chute = parseInt(prompt(`Digite um número entre 1 e ${numeroMaximo}`));
    contador++;
    if (chute == numeroSecreto) {
        palavraTentativa = contador > 1 ? "tentativas" : "tentativa"
        alert(`Parabéns! Você acertou o número secreto com ${contador} tentativas`);
    }
    else {
        let palavraMaiorMenor = chute < numeroSecreto ? "maior" : "menor"
        alert(`O número secreto é ${palavraMaiorMenor}`);
    }

}
