

try { 
    console.log("En el try se agrega el codigo a evaluar");
   // noExiste; este es un error probocado ya que esta variable no a sido declarada
    console.log("Segundo mensaje en el try");
    
} catch (error) {
    console.log("Catch, captura cualquier error surgido en el try");
    console.log(error);
    
} finally {
    console.log("El bloque finally se ejecutara siempre al final de un bloque try-catch");
};

// comopersonalizar nuestros propios mensajes

try {
    let numero = t;
    // aqui estamos haciendo un error personalizado

    if (isNaN(numero)) { // en esta linea estamos evaluando que la variable numero sea un numero. isNaN es una funcion que se le pasa un numero y si no es debuelve false
        throw new Error("El caracter introducido do es un numero") // aqui damos un mensaje al usuario por medio de new Error
    }

    console.log(numero * numero);
    
} catch (error) {
    console.log(`Se produjo el siguiente error: ${error}`); 
    
};