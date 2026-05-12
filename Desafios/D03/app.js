let contador = 1;
let contador2 = 10;

while (contador != 10) {
    alert(`Contador: ${contador}`);
    contador++;
}

while (contador2 > 0) {
    alert(`Contador: ${contador2}`);
    contador2--;
}

let numero = prompt('Escolha um número para contagem regressiva:');

while (numero >= 0) {
    console.log(numero);
    numero--;
}

let numero2 = prompt('Escolha um número para contagem progressiva');
let contador3 = 0;

while (contador3 <= numero2) {
    console.log(contador3);
    contador3++
}

alert('Fim.');