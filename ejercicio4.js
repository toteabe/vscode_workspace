//Solicita por teclado tres números; 
// si el primero es negativo, muestra el producto de los tres
//  y si no lo es, muestra la suma

//https://www.npmjs.com/package/prompt-sync?activeTab=readme
//Forma nativa de importar módulos en node
//           create________________()
const prompt = require('prompt-sync')();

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
    console.log('Formato incorrecto!!');
    flagFormatoOk = false;
}

let c = prompt('Introduzca c:');
c = Number(c);

//Validacion
if (Number.isNaN(c)) {
    console.log('Formato incorrecto!!');
    flagFormatoOk = false;
}


if (flagFormatoOk) {

    if (a < 0) {
        let producto = a * b *c;
        console.log(producto);
    }


}


