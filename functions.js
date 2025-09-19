// funcion declarada
// en esta funcion no devuelve ningun valor

function nombresLlm() {
    console.log("Chatgpt");
    console.log("Deepseak");
    console.log("Geminis");
}
//nombresLlm();  // aqui estamos invocando la funcion y hay que colocarle parentesis al final

// esta funcion si me retorna un valor por medio de return y asignando la funcion a una variable
function funcionConValor() {
    console.log("Rock");
    return "no me gusta el reagueton";
    console.log("Punk");
    console.log("Pop");
    return "Que viva el rock a muerte"
}
//let valorFuncion = funcionConValor();
//console.log(valorFuncion);

// aqui la funcion recibe valores

function saludar(nombre, edad) {
    console.log(`Hola me llamo ${nombre} y tengo ${edad} años.`)
}

saludar("naza", 6);

// funcion declarada

function funcionDeclarada() {
    console.log("Esto es una funcion declarada puede invocarse en cualquier parte de nuestro codigo, incluso antes de que la funcion sea declarada")
}
funcionDeclarada(); // esta invocacion puede ir aqui o estar arriba de la funcion funcionDeclarada igual va servir

// funcion expresada o anonima (AQUI USAMOS LAS FUNCIONES COMO EXPRESIONES CREAMOS LA FUNCION Y SE LA ASIGNAMOS A UNA VARIABLE COMUNMETE SE USA CONST)
// aqui si se quiere no se le coloca nombre a la funcion porque ya la variable con la funcion asignada tiene su nombre

const funcionExpresada = function() {
    console.log("Esto es una funcion anonima o expresada esta funcion esta asignada a la const funcionExpresada");
}
funcionExpresada();



