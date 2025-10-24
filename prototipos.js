// EN LA PROGRAMACION ORIENTADA A OBJETOS (POO) HAY CUATRO CONCEPTOS IMPORTANTES
// 1. CLASES = es un modelo a seguir con este creamos instancias
// 2. OBJETOS = es una instancia de una clase o una copia del modela a seguir
// 3. ATRIBUTOS (caracteristica de un objeto) = variables dentro de un objeto
// 4. METODOS   (caracteristica de un objeto) = son las acciones que un objeto puede realizar o funciones dentro de un objeto

// PROTOTIPO EN JS= es un mecanismo por el cual un objeto puede heredar de un OBJETO PADRE atributos y metodos es decir funciones

// objeto literal
const animal = {
    nombre: "Snoopy",
    sonar() {
        console.log("hago sonidos porque estoy vivo");
    }
};
console.log(animal);

const animal2 = {
    nombre: "Lola Bonny",
    sonar() {
        console.log("hago sonidos porque estoy vivo");
    }
};
console.log(animal2);


// COMO GENERAR UN PROTOTIPO EN EL CUAL NOS BASEMOS PARA GENERAR N CANTIDAD DE ANIMALES QUE ES EL EJEMPLO Y NO ESTAR COPIANDO Y PEGANDO
// LO QUE HACEMOS ES CREAR UNA FUNCION QUE SE LE LLAMA (FUNCION CONSTRUCTORA) PORQUE SE CONSTRUYE UNA SOLA VEZ Y A PARTIR DE ELLA
// GENERAMOS NUEVAS INSTANCIAS O NUEVOS OBJETOS QUE SEAN DE ESTE TIPO DE FUNCION CONSTRUCTORA, UNA FUNCION EN SI GENERA UN PROTOTIPO VACIO
// EN LAS FUNCIONES CONSTRUCTORA LOS METODOS Y ATRIBUTOS TIENE QUE IR CON THIS
// LAS FUNCIONES CONSTRUCTORA LO IDEAL ES QUE TENGA SOLO LOS ATRIBUTOS Y LOS METODOS LOS SAQUEMOS DE LA FUNCION Y LOS PEGUEMAS AL PROTOTIPO

// funciom constructora
// aqui los metodos estan en en la funcion constructura y no es buena practica
    
function Animal(nombre, genero) {

    // atributos
    this.nombre = nombre;
    this.genero = genero;

    // metodos
    this.sonar = function () {
        console.log("hago sonidos porque estoy vivo")
    }
    
    this.saludar = function () {
        console.log(`Hola me llamo ${this.nombre}`)
    }

}

// ya con la funcion constructora hace que no tenga que estar copiando y pegando
// para crear las instancias de snoopy y lola bonny es de la siguiente manera
// creamos una variable con el nombre snoopy y este va ser igual a la palabra reservada new que nos permite crear una nueva instancia

const Snoopy = new Animal("Snoopy", "Macho",), lolaBonny = new Animal("Lola Bonny", "Hembra");
console.log(Snoopy);
console.log(lolaBonny);

// invocacion de los metodos o funciones
Snoopy.sonar();
Snoopy.saludar();

lolaBonny.sonar();
lolaBonny.saludar();





// FUNCION CONSTRUCTORA DONDE ASIGNAMOS LOS METODOS AL PROTOTIPO, NO A LA FUNCION COMO TAL ASI SE DEBEN HACER ESTA ES BUENA PRACTICA
   
function Animal(nombre, genero) {
    // atributos
    this.nombre = nombre;
    this.genero = genero;

    // metodos agregados al prototipo de la funcion constructor, cada vez que generemos una nueva variable animal las funcion tiene la asignacion de los atributos

    Animal.prototype.sonar = function () {
        console.log("hago sonidos porque estoy vivo")
    }
    
    Animal.prototype.saludar = function () {
        console.log(`Hola me llamo ${this.nombre}`)
    }

}

// ya con la funcion constructora hace que no tenga que estar copiando y pegando
// para crear las instancias de snoopy y lola bonny es de la siguiente manera
// creamos una variable con el nombre snoopy y este va ser igual a la palabra reservada new que nos permite crear una nueva instancia

const Snoopy = new Animal("Snoopy", "Macho",), lolaBonny = new Animal("Lola Bonny", "Hembra");
console.log(Snoopy);
console.log(lolaBonny);

// invocacion de los metodos o funciones
Snoopy.sonar();
Snoopy.saludar();

lolaBonny.sonar();
lolaBonny.saludar();
