const numero1 = document.getElementById("numero1")
const numero2 = document.getElementById("numero2")
const resultado = document.getElementById("resultado")

function multiplicacion(){
	var n1 = parseFloat(numero1.value) || 0
	var n2 = parseFloat(numero2.value) || 0
	var multiplicacion = n1 * n2
	console.log("la multiplicacion es: "+multiplicacion)
	resultado.innerHTML=multiplicacion
}

numero1.addEventListener("input", multiplicacion)
numero2.addEventListener("input", multiplicacion)