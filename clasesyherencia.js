// AQUI VAMOS A CONVERTIR ESTA FUNCION CONSTRUCTORA EN UNA CLASE
// LAS CLASES NO RECIBEN PARAMETROS, para poder recibir parametro a la hora que creamos un objeto de este tipo de clase las clases tiene un metodo  especial que se llama constructor y este metodo es el que va recibir dichas propiedades
// super es un metodo especial que nos permite invocar al constructor de la clase del cual herede

class Animal {

    constructor(nombre, genero) {  // el constructor es un metodo especial que se ejecuta en el momento de instanciar la clase
        this.nombre = nombre;      // esta es una propiedad
        this.genero = genero;      // esta es una propiedad
}
    
    

    // metodos estos si pueden recibir parametos
    sonar = function () {
        console.log("hago sonidos porque estoy vivo")
    }
    
    saludar = function () {
        console.log(`Hola me llamo ${this.nombre}`)
    }

}

// AQUI VAMOS A HACERLE A SCOOBY SU CLASE PERRO, Y SE LOGRA QUE HEREDE ES DECIRLE QUE EL PROTOTIPO DE PERRO VA SER UN NUEVO ANIMAL Y CREAR SU PROPIO CONSTRUCTOR Y DENTRO DE LA FUNCION CONSTRUCTORA CREARLE LA PROPIEDA SUPER (con la palabra extends se le dice a la clase perro que herede el prototipo Animal) y dento del constructor perro incluir los parametros
class Perro extends Animal{
    constructor(nombre, genero, tamanio) {
        super(nombre, genero)  // super es un metodo que manda a llamar el constructoe de la clase padre que en este caso es Animal
        this.tamanio;  // este es una propiedad exclusiva de perro en este ejemplo y se define dentro del constructor de perro pero fuera de super
    }

    sonar() {
        console.log("Soy un perro y mi sonido es un ladrido");
    }

    ladrar() {
        console.log("Guauuu Guauuu")
    }
}     


// aqui lo unico que hay que hacer es invocar las variables
const mimi = new Animal("Mimi", "Hembra"), scooby = new Perro("Scooby", "Macho","Gigante");  // aqui scooby es un nuevo perro porque ya se le construyo su clase y su nueva propied

console.log(mimi);
// aqui se ejecuta los metodos de sonar y saludar de mimi
mimi.sonar();
mimi.saludar
console.log(scooby);
// aqui se ejecuta los metodos de sonar y saludar de scooby
scooby.sonar();
scooby.saludar();
scooby.ladrar();  