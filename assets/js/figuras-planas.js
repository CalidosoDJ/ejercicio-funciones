// calculo de cubo
function cubo(){
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;
    let num3 = document.getElementById("num3").value;

    let resultado = cuboResultado(num1, num2, num3);

    document.getElementById("resultado").innerHTML = resultado;
}

function cuboResultado(num1, num2, num3){
    return "El volumen del cubo es: " + (num1 * num2 * num3);
}

// calculo de paralelepipedo
function paralelepipedo(){
    let valor1 = document.getElementById("valor1").value;
    let valor2 = document.getElementById("valor2").value;
    let valor3 = document.getElementById("valor3").value;

    let resultado = paraResult(valor1, valor2, valor3);

    document.getElementById("result").innerHTML = resultado;
}

function paraResult(valor1, valor2, valor3){
    return "El volumen del paralelepipedo es: " + (valor1 * valor2 * valor3);
}

//calculo de el cilindro

function cilindro(){
    let radio = document.getElementById("radio").value;
    let altura = document.getElementById("altura").value;
    let volumen = Math.PI * (radio * radio) * altura;
    

    document.getElementById("resultadoCilindro").innerHTML = "El volumen del cilindro es: " + volumen.toFixed(2);
}
function calcularCilindro(){
    return Math.PI* (radio * radio) * altura;
}

//calculo de esfera

function esfera(){
    let radio = document.getElementById("radio").value;
    let volumen = (radio * radio * radio) * Math.PI;

    let resultado = calcularEsfera(volumen * 4 / 3) ;

    document.getElementById("resultadoEsfera").innerHTML = "El volumen de esfera es: " + resultado.toFixed(2);
}

function calcularEsfera(){
    return (radio * radio * radio) * Math.PI;
}

// caclulo cono

function cono(){    
    let radio = Number(document.getElementById("radio").value);
    let altura = Number(document.getElementById("altura").value);

    let volumen = mostrarCono(1 / 3 * Math.PI * (radio * radio) * altura);

    document.getElementById("resultadoCono".innerHTML = "El volumen de cono es: " + volumen);

}

function mostrarCono(radio, altura){
    return "El volumen de cono es" + (1 / 3)* Math.PI * (radio * radio) * altura;
;
}