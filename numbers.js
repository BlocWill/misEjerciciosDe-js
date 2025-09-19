let a = 2;
let b = new Number(1);  // con el constructor del numbers
let c = 7.19;
let d = "5.6";

console.log(a, b);
console.log(c.toFixed(1));  //este metodo dice cuantos decimales va tener un valor numerico y es lo que va en los () del tofixed
console.log(c.toFixed(6));
console.log(parseInt(c)); //puede esperar cadena de texto o numero, si hay una variable que vale un numero me da la parte entera
console.log(parseFloat(c)) // este me da los decimales o la parte flotante pero me dala la parte entera y decimales
console.log(typeof c, typeof d);
console.log(a + b);
console.log(c + parseInt(d)); //aqui hicimo un casting cambio de tipo de dato de string a numbers
console.log(c + parseFloat(d)); // aqui hace mejor la suma  porque suma bien los decimales
