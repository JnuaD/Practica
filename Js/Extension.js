window.onload = function() {
    document.getElementById("sumar").onclick = function() {
        ejecutarOperacion("sumar");
    }
    document.getElementById("restar").onclick = function() {
        ejecutarOperacion("restar");
    }
    document.getElementById("multiplicar").onclick = function() {
        ejecutarOperacion("multiplicar");
    }
    document.getElementById("dividir").onclick = function() {
        ejecutarOperacion("dividir");
    }
    document.getElementById("aleatorio").onclick = function() {
        ejecutarOperacion("aleatorio");
    }
    document.getElementById("potencia").onclick = function() {
        ejecutarOperacion("potencia");
    }
    document.getElementById("raiz").onclick = function() {
        ejecutarOperacion("raiz");
    }
    document.getElementById("modulo").onclick = function() {
        ejecutarOperacion("modulo");
    }
    document.getElementById("limpiar").onclick = function() {
        ejecutarOperacion("limpiar");
    }
    document.getElementById("limpiar").onclick = function() {
        document.getElementById("num1").value = "";
        document.getElementById("num2").value = "";
        document.getElementById("resultado").innerText = "";
    }
}