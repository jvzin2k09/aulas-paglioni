function somar(){
    let num
    let num1
    num = parseInt (document.getElementById('1').value)
    num1 = parseInt (document.getElementById('2').value)
    document.getElementById('resultado').innerText = num+num1
    console.log(num+num1)
}
function subtrair(){
    let num3
    let num1
    num3 = parseInt (document.getElementById('3').value)
    num1 = parseInt (document.getElementById('4').value)
    document.getElementById('resultado2').innerText = num-num1
    console.log(num-num1)
}
function multiplicar(){
    let num
    let num1
    num = parseInt (document.getElementById('5').value)
    num1 = parseInt (document.getElementById('6').value)
    document.getElementById('resultado3').innerText = num*num1
    console.log(num*num1)
}
function area(){
    let num
    let num1
    num = parseInt (document.getElementById('7').value)
    num1 = parseInt (document.getElementById('8').value)
    document.getElementById('resultado4').innerText = num*num1/2
    console.log(num*num1/2)
}
function areaQuadrado(){
    let num
    num = parseInt (document.getElementById('9').value)
    document.getElementById('resultado5').innerText = num*num
    console.log(num*num)
}
function areaRetangulo(){
    let num
    let num1
    num = parseInt (document.getElementById('10').value)
    num1 = parseInt (document.getElementById('11').value)
    document.getElementById('resultado6').innerText = num*num1
    console.log(num*num1)
}
function areaTrapezio(){
    let num
    let num1
    let num2
    num = parseInt (document.getElementById('12').value)
    num1 = parseInt (document.getElementById('13').value)
    num2 = parseInt (document.getElementById('14').value)
    document.getElementById('resultado7').innerText = (num*num1) / 2
    console.log(((num+num1)*num2) / 2)
}
function areaLosango(){
    let num
    let num1
    num = parseInt (document.getElementById('15').value)
    num1 = parseInt (document.getElementById('16').value)
    document.getElementById('resultado8').innerText = (numnum)(num1)
    console.log((num15num15)(num1))
   
}
function areaCirculo(){
    let num
    num = parseInt (document.getElementById('17').value)
    document.getElementById('resultado9').innerText = (3.14)(numnum)
    console.log((3.14)(numnum))
}

function areaSetor(){
    let num
    let num1
    num18 = parseInt(document.getElementById('18').value)
    num19 = parseInt(document.getElementById('19').value)
    document.getElementById('resultado10').innerText = (num18 * 360) * 3.14 * (num19 * num19)
    console.log((num * 360) * 3.14 * (num1 * num1))
}

function areaCoroa(){
    let num
    let num1
    num20 = parseInt(document.getElementById('20').value)
    num21 = parseInt(document.getElementById('21').value)
    document.getElementById('resultado11').innerText = 3.14 * (num20 * num20) - (num21 * num21)
    console.log(3.14 * (num * num) - (num1 * num1))
}

function areaElipse(){
    let num
    let num1
    num22 = parseInt(document.getElementById('22').value)
    num23 = parseInt(document.getElementById('23').value)
    document.getElementById('resultado12').innerText = 3.14 * num22 * num23
    console.log(3.14 * num * num1)
}

function areaParalelogramo(){
    let num
    let num1
    num24 = parseInt(document.getElementById('24').value) // Base
    num25 = parseInt(document.getElementById('25').value) // Altura
    document.getElementById('resultado13').innerText = num24 * num25
    console.log(num * num1)
}

function areaPoligono() {
    let num
    let num1
    num26 = parseInt(document.getElementById('26').value) // Semiperímetro
    num27 = parseInt(document.getElementById('27').value) // Apótema
    document.getElementById('resultado14').innerText = num26 * num27
    console.log(num * num1)
}