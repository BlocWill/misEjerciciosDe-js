
   
function Animal(nombre, genero) {
    // atributos
    this.nombre = nombre;
    this.genero = genero;


    Animal.prototype.sonar = function () {
        console.log("hago sonidos porque estoy vivo")
    }
    
    Animal.prototype.saludar = function () {
        console.log(`Hola me llamo ${this.nombre}`)
    }

}

// herencia prototipica
function Perro(nombre, genero, tamanio) {
    this.super = Animal;  // en las Class y tratamos de hacer la herencia tenemos un metodo llamado super que llama al constructor de la clss padre, pero aqui creamos una variable que cuelga de this igual la llamamos super a esta variable y super va ser igual al prototipo del cual nos vamos a basar para hacer la herencia hacia Perro
    this.super(nombre, genero); // aqui ejecutamos el metodo super y si super es la funcion constructora Animal recibe esos dos parametros
    this.tamanio = tamanio;  // a Perro se le añadio un atributo adicional que no esta en la funcion constructora padre Animal y hay que generarla en esta funcioncomstructora Perro
}
// aqui Perro esta heredando de Animal, para no volver a cometer el error de que cada vez que se quiera hacer una nueva instancia de la funcion constructora Perro estaria generando una propiedad super donde clonaria todo el prototipo Animal, aqui asignamos el prototipo de Perro que sea una instancia de Animal
Perro.prototype = new Animal();
Perro.prototype.constructor = Perro;  //aqui estamos generando su propio constructor a la funcion constructora Perro: con esto al igualarlo al mismo constructor va halar todas las caracteristicas de su protptipo padre que es Animal

// aqui es una sobreescritura del prototipo padre en el hijo
Perro.prototype.sonar = function () {
    console.log("soy un perro y mi sonido es ladrar")
}
Perro.prototype.ladrar = function () {
    console.log("guaooo guaooo!!!")
}



const Snoopy = new Perro("Snoopy", "Macho","Mediano"), lolaBonny = new Animal("Lola Bonny", "Hembra");
console.log(Snoopy);
console.log(lolaBonny);

// invocacion de los metodos o funciones
Snoopy.sonar();
Snoopy.saludar();
Snoopy.ladrar();

lolaBonny.sonar();
lolaBonny.saludar();