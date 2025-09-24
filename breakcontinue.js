// break continue nos van ayudar acontrolar un poco el flujo de nuestra estructura de control sobre todo cuando
// estamos en un loop y que necesitamos llegar a un cierto numero y que cuando ya lleguemos a ese numero de repeticiones
// salirnos romper la estructura o saltarnos ciertas vueltas a un bucle en base a un patron ejemplo de una lista
// que queremos imprimir solo los numeros pares o imparres (la palabra break continue no se puene usar en metodos de los arreglos)
// estan destinadas para usarlas en estructuras de control for while do whilw switch if case

let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

for (i = 0; i < numeros.length; i++) {
    if (i === 5) {  // aqui dice si i vale 5, y si quiero que cuando i valga 5 se salga del for
        break;       // uso la palabra break como freno
    }
    console.log(numeros[i])  // asi recorros los elementos de 1 al 0
    
};


for (i = 0; i < numeros.length; i++) {
    if (i === 5) {    // aqui estamos recorriendo posiciones el 1 en la posicion 0, el 2 en la pocicion 1 y asi 
        continue;  //  este omite que imprima o ejecute el codigo que esta en esa iteracion, este se salta la iteracion por la condicional que invocamos el continue
    }
    console.log(numeros[i]);
}