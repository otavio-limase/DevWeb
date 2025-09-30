console.log("teste javascript")

function getNumero1(){
    let num1 = document.getElementById("num1").value;
    return parseFloat(num1);
}

function getNumero2(){
    let num2 = document.getElementById("num2").value;
    return parseFloat(num2);
}

function somar(){
    let n1 = getNumero1();
    let n2 = getNumero2();
    let soma = 0;

    if (n1 >= 0 && n2 >=0 ) {
        soma = n1 + n2;
        let local = document.getElementById("resp");
        local.innerText = "Resposta: " + soma;
    }else{
            alert("Digite numeros maiores que zero!!!!!!!!!");
    }
}

function subtrai(){
    let n1 = getNumero1();
    let n2 = getNumero2();
    let soma = 0;

    if (n1 >= 0 && n2 >=0 ) {
        subtrai = n1 - n2;
        let local = document.getElementById("resp");
        local.innerText = "Resposta: " + subtrai;
    }else{
            alert("Digite numeros maiores que zero!!!!!!!!!");
    }
}