
let dia = 'a';
let nombreDia = '';

switch (dia) {
    case 1:
        nombreDia = 'lunes';
        break;

    case 2:
        nombreDia = 'martes';
        break;

    case 3:
        nombreDia = 'miércoles';
        break;

    default:
        nombreDia = 'Valor día incorrecto';
        break;
}

console.log(nombreDia);