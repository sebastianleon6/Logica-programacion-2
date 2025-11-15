//const prompt = require("prompt-sync")();
// Práctica de Conversión de Temperaturas //

function convertir() {
    
    let input = document.getElementById("temp").value;
    let grados = parseFloat(input);

    
    if (isNaN(grados)) {
        alert("❌ Error: Debes ingresar un número válido.");
        return;
    }

   
    let fahrenheit = (grados * 9/5) + 32;
    let kelvin = grados + 273.15;

   
    console.log(grados + "°C: "+"Grados Celsius " + " a " );
    console.log("Fahrenheit: " + fahrenheit.toFixed(2));
    console.log("Kelvin: " + kelvin.toFixed(2));
}


