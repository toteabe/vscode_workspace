//Se pide realizar un algoritmo que lea dos números 
// e indique el mayor, o si son iguales.

//https://www.npmjs.com/package/prompt-sync?activeTab=readme
//Forma nativa de importar módulos en node
//           create________________()
let prompt = require('prompt-sync')();

//Formato de variable camelCase, frente al formato variable snake_case
let flagFormatoOk = true;

let a = prompt('Introduzca a:');
a = Number(a);

//Validacion
if (Number.isNaN(a)) {
    console.log('Formato incorrecto!!');
    flagFormatoOk = false;
}

let b = prompt('Introduzca b:');

b = Number(b);

//Validacion
if (Number.isNaN(b)) {
    console.log("Formato incorrecto!!");
    flagFormatoOk = false;
}

if (flagFormatoOk) {
    //Validacion de numeros OK, luego hago el procesamiento/calculos

    if (a > b) {
        //Backtip ` se realiza interpolacion de cadena, frente concatenación
        console.log(`El mayor es ${a}`);
    } else if ( a == b ) {
        console.log('Son iguales');
    } else {
        // if (a < b)
        console.log(`El mayor es ${b}`);
    }


} else {
    console.log('Formatos incorrectos, no se puede calcular!');
}