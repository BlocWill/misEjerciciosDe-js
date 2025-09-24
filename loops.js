// LOOP WHILE
let contador = 10; 

while (contador < 10) {
    console.log("while" + contador);
    contador++;
};

// DO WHILE

do {
    console.log("do while" + contador);
    contador++;
} while (contador < 10);


// bucle for, este consta de 3 partes, dentro de los () del for va la inicializacion de la variable, luego va la condicion que se va evaluar y al final el decremento
// o incremento todo va dentro de los parentesis de for

for (let index = 0; index < 10; index++) {
    console.log("for" + index);
    
};

// aqui estamos recorriendo los elementos de este arreglo
let numeros = [10, 20, 30, 40, 50, 60, 70, 80, 90,];
for (i = 0; i < numeros.length; i++) {
    console.log(numeros [i]);
};

// for in, este me va permitir recorrer las propiedades (llaves o key) de un OBJETO, este bucle es como un for especial para objetos

const naza = {
    nombre: "Naza",
    apellido: "Gonzalez",
    edad: 6

}

for (const key in naza) {
    console.log(key);
}

// PARA IMPRIMIR LA PROPIEDAD O LLAVE  Y EL VALOR DE ESTE O EL VALUE

for (const key in naza) {
    console.log(`llave: ${key}, value: ${naza[key]}`); // para imprimir el valor de una llave se usa [] como se ve en el ejercicio
};

// for of, este nos va permitir recorrer todos los elementos de cualquier objeto (array) que sea iterable en js este es mas para array, iterable signica
// que se puede partirlo en pequeños elementos como los array que cada uno de sus pociciones es un elemento o como las cadenas que cadad caracter se puede recorrer

for (const elementos of numeros) {
    console.log(elementos)
};

let cadena = "Dulce Nazita";
for (const caracter of cadena) {
    console.log(caracter)
};







