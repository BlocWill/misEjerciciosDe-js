// los objetos literale este es una nueva forma de escribir atributos y metodos incluso de asignarlo

let nombre = "Bartolomeo",
    edad = 8;

// este en un objeto con dos propiedades y un metodo con la funcion llorar
const perro = {
    nombre: nombre,
    edad: edad,
    llorar: function () {
        console.log("Auuuuu")
    }
};
console.log(perro);
perro.llorar()

// aqui con las caracteristicas de objetos literales

const dog = {
    nombre,
    edad,
    raza: "callejero",
    llorar(){     // aqui tenemos una forma de escribir esste metodo en objetos literales quitamos los dos punto la palabra function solo el console con el mensaje
      console.log("Auuuu Auuuu Auuuu")
    }
}
console.log(dog);
dog.llorar()
//aqui lo que va hacer es entender que el nombre de la propiedadque se le asigna a la nueva propiedad de este objeto
// es igual al nombre de la variable que se le esta creando dentro del objeto y que su valor va ser el valor que almacene

// y siquiero agregar otra propiedad lo cual no tengo guardada en una variable por ejemplo vamos agregar la propiedad
// raza, no pasaria nada o no me daria error, aqui le agrego la propiedad y le doy un valor

// ahora que sucederia con lod metodos ahora aqui tenemos una manera de simplificarlos