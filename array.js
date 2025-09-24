// array se aconseja usar const pero tambien si quiero usar let

const a = [];
const b = [1, true, "Naza", ["a", "b", "c",[1,2,3]]];
console.log(a);
console.log(b.length);
console.log(b);
console.log(b[2]);
console.log(b[0]);
console.log(b[3][0]);
console.log(b[3][3][0]);

// NUEVAS FORMAS DE CREAR ARREGLO

const c = Array.of("a", "d", "r", "i",9, 8, 7);  // aqui creamos un array con el metodo of
console.log(c);

const d = Array(10).fill(false); // aqui se hace un arreglo de 10 posiciones con un valor de falso usando el metodo fill
console.log(d);

// otra forma de crear arreglos pero ya casi no se usa con su constructor new

const e = new Array("x", "y", "z", true, 9);
console.log(e);

// IMPORTANTE PARA AGREGAR ELEMENTOS AL FINAL DEL ARREGLO CON EL METODO (PUSH)

const colores = ["Amarillo", "Azul", "Rojo"];
console.log(colores);

colores.push("Siete estrellas");  // con el metodo push agregamos elementos al FINAL array
console.log(colores);


colores.pop();  // ESTE METODO POP ME QUITA O ELIMINA EL ULTIMO ELEMENTO
console.log(colores); 

// IMPORTAAANTEE METODO  forEach, ESTE METODO NOS PERMITE EJECUTAR UNA FUNCION POR CADA UNO DE LOS ELEMENTOS QUE TENGA EL ARRAY
// esta es una funcion anonima
 colores.forEach(function (el,index) {     // item, el ,elemento es lo mismo
    console.log(`<li id= "${index}">${el}</li>`);
});  // REALIZA LA ACCION ESPECIFICADA PARA CADA ELEMENTO DEL ARRAY DENTRO DE ( ) DE LA FUNCTION VAN OTROS PARENTESIS Y LAS LLAVES POR SER FUNCION, en los parentesis de la
// van los PARAMETROS que queramos agregar en este caso tambien agregamos un indfex para que los li tengan una referencia ahi agregamos el parametri index para que
// los li tengan una id unica. el que esta en los parentesis de function es el parametro de elemento que se va iterar, casi siempre se usa el o element