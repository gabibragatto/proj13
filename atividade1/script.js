let idades = [];
let maioridade = 0;
let posicao = 0;

for (let i = 0; i < 4; i++) {
    let idade = Number(prompt(`Digite a idade da ${i + 1}ª pessoa:`));
    idades[i] = idade;

    if (idade > maioridade) {
        maioridade = idade;
        posicao = i + 1;
    }
}

alert(`Maior idade: ${maioridade}`);
alert(`Posição da maior idade: ${posicao}`);