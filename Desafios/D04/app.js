console.log('Boas-vindas!');

let nome = prompt('Digite o seu nome');
console.log(`Olá ${nome}!`);
alert(`Olá ${nome}!`);

let linguagem = prompt('Qual a linguagem de programação que você mais gosta?');
console.log(linguagem);

let valor1 = prompt('Escolha um valor');
let valor2 = prompt('Escolha um outro valor');
let resultado = valor1 + valor2;
console.log(`A soma de ${valor1} e ${valor2} é igual a ${resultado}.`);

let valor3 = prompt('Escolha um valor.');
let valor4 = prompt('Escolha outro valor');
let resultado2 = valor3 - valor4;
console.log(`A diferença entre ${valor3} e ${valor4} é igual a ${resultado2}.`);

let idade = prompt('Insira a sua idade.');
if(idade >= 18) {
    console.log('Você ja é de maior!.');
} else {
    console.log('Você ainda é de menor!.');
}

let numero = prompt('Insira um valor.');
if(numero >= 1) {
    console.log('Você inseriu um valor positivo!.');
} else if(numero == 0) {
    console.log('Você inseriu zero!.');
} else if(numero < 0) {
    console.log('Você inseriu um valor negativo!.');
}

let contador = 1;
while(contador <= 10) {
    console.log(contador);
    contador++;
}

let nota = prompt('Insira sua nota.');
let resultado3 = nota >= 7 ? 'Aprovado' : 'Reprovado';
console.log(resultado3);

let nAleatorio = Math.random();
console.log(nAleatorio);

let nAleatorio2 = parseInt(Math.random() * 10) + 1;
console.log(nAleatorio2);

let nAleatorio3 = parseInt(Math.random() * 1000) + 1;
console.log(nAleatorio3);