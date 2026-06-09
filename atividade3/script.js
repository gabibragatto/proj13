let nomes = [];
let alturas = [];
let continuar = "S";
let i = 0;
let maiorAltura = 0;
let menorAltura = 0;
let nomeMaior = "";
let nomeMenor = "";

while (continuar === "S") {
    nomes[i] = prompt("Digite o nome:");
    alturas[i] = Number(prompt("Digite a altura:"));
// toda vez que o usuário digitar "S" para continuar vai paracer as caixas para digitar os nomes e as alturas

    if (i === 0) {
        maiorAltura = alturas[i];
        menorAltura = alturas[i];
        nomeMaior = nomes[i];
        nomeMenor = nomes[i];
        // aqui a primeira pessoa cadastrada é usada como referência para se definir a altura é maior ou menor
    }

    if (alturas[i] > maiorAltura) {
        maiorAltura = alturas[i];
        nomeMaior = nomes[i];
        // verifica se a altura atual é a maior
    }

    if (alturas[i] < menorAltura) {
        menorAltura = alturas[i];
        nomeMenor = nomes[i];
        // verificar se a altura atual é a menor
    }

    continuar = prompt("Deseja continuar? (S/N)").toUpperCase();

    i++;
}

alert(`Maior altura: ${maiorAltura} m
Pessoa: ${nomeMaior}`);
// o "m" serve para pular uma linha na caixa do alert

alert(`Menor altura: ${menorAltura} m
Pessoa: ${nomeMenor}`);