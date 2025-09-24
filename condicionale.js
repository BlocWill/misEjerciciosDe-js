let edad = 20;
if (edad > 17) {
    console.log("Eres mayor de edad")
} else {
    console.log("eres menor de edad")
};

if (edad >= 18) {
    console.log("Eres mayor de edad")
} else {
    console.log("Eres menor de edad")
};

/* Dejame dormir - 0hrs 5hrs
   Buenos dias - 6hrs 11hrs
   Buenas tardes 12hrs 18hrs
   Buenas noche 19hrs 23hrs */

let hora = 3;

if (hora <= 5 && hora >= 0) {
    console.log("Dejenme dormir")
} else if (hora >= 6 && hora <= 11) {
    console.log("Buenos dias")
} else if (hora >= 12 && hora <= 18) {
    console.log("Buenas tardes")
} else {
    console.log("Buenas noches")
};


if (hora < 6) {
    console.log("Dejenme dormir")
} else if (hora > 5 && hora < 12) {
    console.log("Buenos dias")
} else if (hora > 11 && hora < 19) {
    console.log("Buenas tardes")
} else {
    console.log("Buenas noches")
};   


// OPERADOR TERNARIO SE LLAMA TERNARIO PORQUE TIENE TRES PARTES
// 1. UNA CONDICION QUE VA ENTRE PARENTESIS () SI ESTA CONDICION SE CUMPLE A VERDADERO SIGUE A UN
// 2. SIGNO DE INTERROGACION ? QUE ES LA PARTE SI EL CODIGO SE CUMPLE A VERDADERO
// 3. DOS PUNTOS : QUE ES LA PARTE QUE QUIERES QUE SE EJECUTE SI LA CONDICION ES FALSA

let eresMayor = (edad >= 18) ? "Eres mayor de edad" : "Eres menor de edad"
console.log(eresMayor);


// SWITCH - CASE
// ESTA NOS SIRVE CUANDO TENGAMOS DIFERENTES VALORES PARA UNA MISMA VARIABLE

/* domingo - 0
   lunes - 1
   martes - 2
   miercoles - 3
   jueves - 4
   viernes - 5
   sabados - 5 */
   

let dia = 6;  // esta variable puede tomar diferentes valores ahora vale martes, entre () DEL SWITCH VA LA VARIABLE A EVALUAR

switch (dia) {    
    case 0:
        console.log("domingo")
        break;
    case 1:
        console.log("lunes")
        break;
    case 2:
        console.log("martes")
        break;
    case 3:
        console.log("miercoles")
        break;
    case 4:
        console.log("jueves")
        break;
    case 5:
        console.log("viernes")
        break;
    case 6:
        console.log("sabado")
        break;
    default:
        console.log("dia no existe")
        break;
        
};

// ESTAS SON LAS 4 ESTRUCTURAS MAS COMUNES AL TRABAJAR CONDICIONALES
// 1. LOS IF ELSE  CUANDO TENGAMOS DOS OPCIONES
//2. EL OPERADOR TERNARIO ES LA VERSION RESUMIDA DEL IF ELSE EN UNA SOLA LINEA DE CODIGO
 