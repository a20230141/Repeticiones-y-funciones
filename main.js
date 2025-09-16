document.writeln("CLASE 2: BUCLES <br><br>")
for (let i=0;i<5;i++){
    document.writeln("este es el paso "+i+"<br>" )
}
let numero = 5
document.writeln("<br> Tabla de multiplicar del "+numero+"<br>")
for (let i=1;i<=10;i++){
    let producto = i*numero
    document.writeln(numero+"x"+i+"="+producto+"<br>")

}

    document.writeln("<br>Números con dos cifras<br>")
    for (let i=10; i<=99;i=i+1){
        document.writeln(i)
}
document.writeln("<br>Números pares<br>")
for (let i=2; i<=100; i=i+2){
    document.writeln(i)
}
    document.writeln("<br>Números impares<br>")
    for (let i=1; i<=99; i=i+2){
    document.writeln(i)
    }
   document.writeln("<br>Números pares<br>")
for (let i=1; i<=50; i=i+1){
    let residuo = i%2
    if (residuo==0){
        document.writeln(i+" Par<br>")
    
    }else{
document.writeln(i+" Impar<br>")
    }
    
}

document.writeln("<br><br>LOS 20 PRIMEROS MULTIPLOS<br>")
let number = parseInt(prompt("Ingresa un número: "))
document.writeln("El numero elegido es: "+number+"<br>")
for(let i=0;i<=20;i++){
document.writeln(i*number)
}

document.writeln("<br><br>MULTIPLOS ENTRE LIMITES")
let minimo = parseInt(prompt("Ingresa el límite mínimo"))
let maximo = parseInt(prompt("Ingresa el límite máximo:"))
let multiplo = parseInt(prompt("Ingresa un número: "))
document.writeln("<br>Los límites son "+minimo+" y "+maximo)
document.writeln("Estos son los múltiplos de "+multiplo+"<br>")
for (let i=minimo;i<maximo;i=i+1){
    if(i%multiplo==0){
        document.writeln(i)
    }
}