// esta es una nueva formna de asignar valores a arreglos y objetos

const numeros = [ 1, 2, 3];   // ahora tengo la necesidad de esterreglo guardar cada uno de las pociciones cada valor en variables diferentes

// asi es SIN destructuracion
let uno = numeros[0],
    dos = numeros[1],
    tres = numeros[2];

console.log(uno, dos, tres);

// con destructuracion

const [one, two, three] = numeros;  // aqui  cada una de las pociciones se estan guardando dinamicamente  en las variable one two, three
console.log(one, two, three);


//destructuracion en un objeto

const persona = {
    nombre: "Wilson",
    apellido: "Gonzalez",
    edad: 44
}

// objeto destructurado
let { nombre, apellido, edad } = persona;
console.log(persona);