//Se pide un algoritmo que lea dos números desde teclado, 
// calculando y escribiendo en pantalla el valor de su suma, resta, producto y división.

//https://www.npmjs.com/package/prompt-sync?activeTab=readme
let prompt = require('prompt-sync')();

let formatoOk = true;

let num1 = prompt('Introduzca número:');

num1 = Number(num1);

if (Number.isNaN(num1)) {
    console.log('Formato número incorrecto!');
    formatoOk = false;
}

let num2 = prompt('Introduzca número:');
num2 = Number(num2);

if (Number.isNaN(num2)) {
    console.log('Formato número incorrecto!');
    formatoOk = false;
}


if (formatoOk) {

    let suma = num1 + num2;
    let resta = num1 - num2;
    let producto = num1 * num2;
    let division = num1 / num2;

    console.log(`suma = ${suma}, resta = ${resta}`);
} else {
    console.log("Formato incorrecto operaciones no realizadas");
}