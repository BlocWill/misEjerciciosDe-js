// EL RARAMETRO REST  esto son una forma de virtualmente ir agregando PARAMETRO infinitos a una FUNCION o dentro de VARIABLE
// si tenemos un arreglo y no sabemos cuantos valores vamos a recibir y con estos valores hacer ciertas operaciones este se escribe
// colocando tres puntos suspensivos ... antes del nombre donde estan guardados esos posibles valores infinito
// ESTOS SON PARAMETROS QUE RECIBE UNA FUNCION

function sumar(a, b, ...c) {
    let resultado = a + b;
    c.forEach(function (n) {
        resultado += n
    })
    return resultado;
};
console.log(sumar(1, 2, 3, 4));  // aqui yo puedo ir agregando parametros tambien se puede hacer en distintos console.log



// OPERADOR SPREAT O OPERADOR DE PROPAGACION ESTE TAMBIEN NOS VA PERMITIR QUE CUANDO UNA EXPRESION LA TENGAMOS QUE EXPANDIR EN SITUACIONES DONDE
// TENGAMOS MULTIPLES O TENGAMOS QUE ALMACENAR MULTIPLES ARGUMENTO O ELEMENTOS  LO PODAMOS HACER

// UN CASO MUY UTIL  EN UN ARREGLO CON CIERTO NUMERO DE ELEMENTOS PERO EN CIERTO MOMENTO SE RECIBEN NUEVOS PARAMETROS PARAMETRO
// USAMOS EL OPERADOR SPEAT ESTE SE EJECUTA EN CUALQUIER SINTENCIA DEL CODIGO

const arr1 = [1, 2, 3, 4, 5],
    arr2 = [6, 7, 8, 9, 0];

console.log(arr1, arr2);

// si tenemos que crear un arreglo3 a partir de estos dos elementos
const arr3 = [...arr1, ...arr2] // asi voy a tener un solop arreglo de 10 posiciones y no dos arreglos con 5 posiciones

console.log(arr3);








