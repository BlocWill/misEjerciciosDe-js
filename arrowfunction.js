// ARROW FUNCTIONS ESTA ES UNA NUEVA FORMA DE DEFIMIR FUNCIONES ANONIMAS QUE SEAN EXPRESADAS, UNA FUNCION EXPRESADA
// SE GENERA CUANDO A UNA VARIABLE LE ASIGNAS  EL VALOR DE UNA FUNCION ANONIMA
// CUANDO LA FUNCION TIENE UNA SOLA LINEA DE CODIGO ENTRE CORCHETES SE PUEDEN OMITIR LAS LLAVES
// PARA RECIBIR PARAMETROS UNA FUNCION FLECHA =>  SIMPLEMENTE COLOCAMOS ENTRE LOS PARENTESIS  EL PASO DE LOS PARAMETROS
// CUANDO UNA FUNCION FLECHA NO RECIBE PARARMETROS FORSOSAMENTE TENEMOS QUE COLOCAR () SI RECIBE UN SOLO PARAMETRO
// NO ES NECESARIO COLOCAR LOS () Y SI TIE MAS DE UN PARAMETRO SI HAY QUE COLOCARLE () LA FUNCION FLECHA TAMBIEN
// TIENE UN RETURN IMPLICITO


// funcion expresada anonima es cuando a una variablese le asigna el valor de una funcion anonima
const saludar = function () {
    console.log("Hola cara e bola, esto es una funcion expresada anonima");
};
saludar(); 

// funcion declarada, la palabra reservada function se escribe de primero
function saludo() {
    console.log("hola esto es funcion decladada, es colocar palabra function y el nombre de la funcion en este caso saludo");
}
saludo();  // en la funcion declarada la invococion  puede ser incluso antes de que la funcion este declarada por medio de un proceso de hoisting


// UNA AROW FUNCTION ES QUITAR LA PALABRA FUNCTION Y ENTRE EL () Y LOS {} COLOCAR =>
const saludando = () => {
    console.log("hala de nuevo, estos es una arrow function");
}
saludando();

// si la funcion tiene una sola linea de instruccion entre las llaves podemos omitir las mismas llaves
const unSaludo = () => console.log("Hola otra vez aqui a la funcion le omitimos los corchetes");
unSaludo();

// para recibir parametros una funcion flecha solo colocamos entre los () el paso de los parametros en este caso (nombre)
const elSaludo = (nombre) => console.log(`Hola ${nombre}`);
elSaludo("Adriana");  // en este parentesis el valor del parametro

// si la funcion flecho solo recibe un parametro no es necesario colocar el parametro entre () si es solo 1 se es mas de uno si se coloca ()
const saludo2 = nombre => console.log(`hola ${nombre}`)
saludo2("wilson");

// aqui es programacion funcional mandamos parametros, transformarlo a una instruccion y luego devolverlo otr vaz las arrowfunction es mejor porque
// nos evitamos escribir la palabra function y la palabra return
 
// en este codigo no esta el retur implicito porque lo estamos escribiendo
const sumar = function (a, b) {
    return a + b;
};
console.log(sumar(8, 9));  // aqui estamos dandole el valor a los parametros a y b


// aqui se vamos hacer codigo con return implicito por medio de una funcion flecha
const sumar2 = (a, b) => a + b;   // como se le pasan dos parametros lleva parentesis
console.log(sumar2(9, 9));   // aqui estamos dandole valor a los parametros a y b


// cuando una una funcion expresada en forma de flecha tiene varias lineas de codigo se hace como una funcion normal con sus corchetes
const funcionDeVariasLineas = () => {
    console.log("chat gpt");
    console.log("deepseek");
    console.log("geminis");
};
funcionDeVariasLineas();


// como iterar sobre cada uno de los numeros de ese arreglo e imprimirlo en pantalla 
const numeros = [1, 2, 3, 4, 5];

numeros.forEach(function (el, index) {   //el forEach aqui recive una funcion que recibe element que recorre del arrey la posicion IMPORTANTE LAS {} SE ABREN DENTRO DE()
    console.log(`El elemento ${el} esta en la posicion ${index}`)
})

// ahora como transformar el ejercicio anterior a arrow function y como tiene una sola linea de codigo se omiten las llaves
numeros.forEach((el, index) => console.log(`${el} esta en la posicion ${index}`)); // RECORDAR QUE LA FLECHA Y EL CONSOLE VAN DENTRO DEL () DE LA FOREACH TODO VA DENTRO



// otra caracteristica importante de las arrow function es capturar el objeto this del constecto en el que se encuentren
//en los OBJETOS hay una palabra reservada llamada this y this hace referencia al objeto o al contexto donde nos encontremos
// los contextos en javascript son el contexto global, cuando se crea una FUNCION ahi existe un contexto, cuando se crea un OBJETO ahi se crea un contexto
// cuando se crea un bloque de llaves tambien ahi se crea un contexto

// aqui creamos una funcion declarada, como es declarada la palabra function se escribe de primero (ejempl del contexto del this)
function perro() {
    console.log(this);
};
/*perro(); */
// al imprimir esto en consola, como la funcion existe dentro del contexto del navegador this se vuelve el objeto window el objeto del doom



// pero si tenemos tenemos un objeto en vez de una funcion como el ejercicio anterior
const gallo = {
    nombre: "claudio",
    cantar: function () {      // RECORDAR SIEMPRE INVOCAR LA FUNCION ABAJO
        console.log(this)
    }
};
gallo.cantar();
// al imprimir esto en consola, this en este contexto es el objeto, a diferencia del ejrcicio anterior donde la funciondonde directamente imprime el this en el
// console.log
// si esta funcion cantar que esta dentro del objeto gallo si la convertimos en funcion flecha el objeto this  ya no es el objeto vuelve a ser
// como en el ejercicio anterior la de la funcion se combierte en el objeto windows

// hay que tener cuidado con utilizar las arrow function para declarar metodos dentro de objetos literales porque tenemos este problema






