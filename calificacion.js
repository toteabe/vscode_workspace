let prompt = require('prompt-sync')();

let notaStr = prompt('Introduzca calificación:');

let notaNum = Number(notaStr); 
 
 switch (notaNum) {
    case 1: 
    case 2: 
    case 3:
    case 4: 
        
        console.log('Suspenso');

    
    case 5:
    case 6:
        console.log('Bien');

    default:
        console.log('Valor fuera de rango');
        break;
}