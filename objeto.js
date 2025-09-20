//usar const cuando trabajamos con objetos con esto evitamos que cambie de valor
const b = {}
console.log(b);

// tambien se pueden crear objetos con su constructor ya es poco usado

const c = new Object()
console.log(c);

// un objeto tambien puede tener un arreglo y un objeto dentro de el, DENTRO DE UN OBJETO LAS VARIABLES SE LLAMAN ATRIBUTOS/PROPIEDADES Y LAS FUNCIONES SE LLAMAS METODOS
const papa = {
    nombre: "Wilson",
    apellido: "Gonzalez",
    edad: 44,
    estatura: 1.77,
    estudiante: false,
    pagaImpuesto: null,
    pasatiempo: ["Tocar guitarra", "Dormir", "Hacer ejercicio"],
    contacto: {
        email: "gonzalezwilson@gmail.com",
        instagram: "Guineo Link",
        telefono: "04165766089"
    },
    saludar: function () {  // aqui dentro del objeto tambien puede ir una llave(saludar) y se le asigna una funcion
        console.log(`Hola`);
    },
    
    decirMiNombre: function () {
        console.log(`Hola me llamo ${this.nombre} ${this.apellido} y tengo ${this.edad} años y me puedes encontrar en instagran como ${this.contacto.instagram}`);
    }

};
console.log(papa);

//para accedera los valores de este objeto se puede con la notacion de los corchetes

/*console.log(papa["nombre"]);
console.log(papa["estatura"]);
console.log(papa["estudiante"]);*/

//PERO ES MEJOR ACCEDERE A LOS VALORES DEL OIBJETO  CON LA NOTACION DEL PUNTO .

console.log(papa.apellido);
console.log(papa.pagaImpuesto);
console.log(papa.pasatiempo);
console.log(papa.pasatiempo[0]); // aqui accedemos unicamente a un valor del arregle que esta adentro del objeto
console.log(papa.contacto);
console.log(papa.contacto.telefono); // en el objeto dentro del objeto para acceder a un valor especifico no es con corchete es con el punto RECORDARLO
papa.saludar(); // la funcion saludar la invocamos asi ya que en inicializacion tiene un console y por ser funcion la invocamos con su parentesis
papa.decirMiNombre();

console.log(Object.keys(papa)); // este metodo me lista todas las llaves del objeto pero solo las llaves sin su valor
console.log(Object.values(papa));  // este metodo me lista los valores de las llaves solo los valores
console.log(papa.hasOwnProperty("nombre")); // esta propiedad permite saber si un objeto tiene una propiedad
console.log(papa.hasOwnProperty("ciudad"));  // este me da false porque  ninguna propiedad del objeto dice ciudad