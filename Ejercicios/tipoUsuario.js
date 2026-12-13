/**
 * Ejercicio 1.1.a: tipo de usuario
Crea un programa que pida al usuario que introduzca una edad y muestre por consola un mensaje en función de la edad introducida:
•	menor de 18: Menor de edad
•	entre 18 y 65: Trabajando o estudiando
•	mayor de 65: Jubilado
También controlaremos los posibles errores con los siguientes mensajes (los mostraremos con console.error:
•	número menor que 0: La edad debe ser positiva
•	número con decimales: Introduce la edad sin decimales
•	no es un número: La edad introducida no es un número
 */

//Codigo Natural
/**
1.	lo primero pides la edad, luego conviertes los datos introducidos en números.

2.	utilizaría un Try/catch para mostrar los errores y dentro abra otra condición If:
    •	si el número o la edad introducido es menor que 0 -> la edad debe ser positivo
    •	si el número o la edad introducido es con numero decimal -> introduce la edad sin decimal
    •	si lo que has introducido no es un numero -> la edad introducida no es un número.

3.	Por último, validaría los datos con una condición if:
    •	si la edad introducida es menor de 18 -> menor de edad
    •	si la edad introducida es mayor de 18 y menor de 65 -> Trabajando o estudiando
    •	si la edad introducida es mayor de 65 -> jubilado

 */
//Codigo JavaScript
let edad = prompt("Introduce tu edad: ");
try {
    edad = Number(edad);

    if (isNaN(edad)) {
        console.error("La edad introducida no es un número");
    } else if (edad < 0) {
        console.error("La edad debe ser positiva");
    } else if (!Number.isInteger(edad)) {
        console.error("Introduce la edad sin decimales");
    } else {
        if (edad < 18) {
            console.log("Menor de edad");
        } else if (edad >= 18 && edad <= 65) {
            console.log("Trabajando o estudiando");
        } else {
            console.log("Jubilado");
        }
    }
} catch (error) {
    console.error(error);
}   