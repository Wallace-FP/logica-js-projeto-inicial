alert("Boas vindas ao nosso site!");

let nome = "Lua";
let idade = 25;
let numeroDeVendas = 50;
let saldoDisponivel = 1000
let mensagemDeErro = "Erro! Preencha todos os campos";

alert(mensagemDeErro);

let nome2 = prompt("Qual o seu nome?");
let idade2 = prompt("Digite sua idade");

if(idade2 >= 18) {
    alert("Pode tirar habilitação!");
};