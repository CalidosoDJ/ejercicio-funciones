//trinagulo

function areaTriangulo() {
    let base = Number(document.getElementById("base").value);
    let altura = Number(document.getElementById("altura").value);

    let resultado = areatri(base, altura);

    document.getElementById("resulTriangulo").innerHTML = resultado;
}
function areatri(base, altura) {
    return "El area de triangulo es: " + (base * altura) / 2;
}

//paralelogramo

function areaP() {
    let base = Number(document.getElementById("bas").value);
    let altura = Number(document.getElementById("altur").value);

    let result = areaParalelo(base, altura);

    document.getElementById("resultadoP").innerHTML = result;

}
function areaParalelo(base, altura) {
    return "El area de Paralelogramo es: " + (base * altura);
}

//rectangulo

function rectangulo() {
    let b = Number(document.getElementById("rec_base").value);
    let a = Number(document.getElementById("rec_altura").value);

    let resulta = areaR(b, a);

    document.getElementById("resultadoR").innerHTML = resulta;

}
function areaR(b, a) {
    return "El area de rectangulo es: " + (b * a);
}

//cuadrado

function cuadrado() {
    let lado = Number(document.getElementById("lado").value);

    let result = areaCuadrado(lado);

    document.getElementById("resultadoC").innerHTML = result;

}
function areaCuadrado(lado) {
    return "El area de cuadrado es: " + (lado * lado);
}

// rombo

function rombo() {
    let D = Number(document.getElementById("diag_mayor").value);
    let d = Number(document.getElementById("diag_menor").value);
    let lado = Number(document.getElementById("lad").value);

    let result = areaRombo(D, d, lado);

    document.getElementById("resultadoRombo").innerHTML = result;
}

function areaRombo(D, d, lado) {
    return "El area de rombo es: " + (D * d) / 2;
}

//cometa

function trapecio() {
    let basemy = Number(document.getElementById("base_mayor").value);
    let basemn = Number(document.getElementById("base_menor").value);
    let altura = Number(document.getElementById("altu").value);

    let result = areaTrapecio(basemy, basemn, altura);

    document.getElementById("resultadoTrap").innerHTML = result;
}

function areaTrapecio(basemy, basemn, altura) {
    return "El area de el trapecio es: " + (((basemy + basemn) * altura) / 2);
}

//circulo

function circulo() {
    let radio = Number(document.getElementById("radio").value);

    let result = areaCirculo(radio);

    document.getElementById("resultadoCirculo").innerHTML = result;

}
function areaCirculo(radio){
    return "El area de circulo es: " + (radio * radio) * Math.PI.toFixed(2);
}