let nomes = [];
let sexos = [];
let salarios = [];

for (let i = 0; i < 5; i++) {
    nomes[i] = prompt(`Digite o nome do funcionário ${i + 1}:`);
    sexos[i] = prompt("Digite o sexo (M/F):").toUpperCase();
    salarios[i] = Number(prompt("Digite o salário:"));
}

alert("Funcionárias que ganham mais de R$ 5.000:");

for (let i = 0; i < 5; i++) {
    if (sexos[i] === "F" && salarios[i] > 5000) {
        alert(`Nome: ${nomes[i]} | Sexo: ${sexos[i]} | Salário: R$ ${salarios[i]}`);
    }
}