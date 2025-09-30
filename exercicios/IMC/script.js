
function getAltura(){
    let altura = document.getElementById("altura").value;
    return parseFloat(altura);
}

function getPeso(){
    let peso = document.getElementById("peso").value;
    return parseFloat(peso);
}

function calcula(){

    let altura = getAltura();
    let peso = getPeso();
    let resultado;
    let local = document.getElementById("resp");

    if(peso > 0 && altura > 0){
        resultado = peso/(altura*altura);
        local.innerText = "Resultado: " + resultado;
        if(resultado <= 18.5){
            local.innerText = "Sua classificação foi: Abaixo do peso!";
        }else{
            if(resultado >= 18.6 && resultado <= 24.9){
                local.innerText = "Sua classificação foi: peso ideal, Parabéns!";
            }else{
                if(resultado >= 25.0 && resultado <= 29.9){
                    local.innerText = "Sua classificação foi: Levemente acima do peso!";
                }else{
                    if(resultado >= 30.0 && resultado <= 34.9){
                        local.innerText = "Sua classificação foi: Obesidade grau I EMAGREÇA";
                    }else{
                        if (resultado >= 35.0 && resultado <= 39.9) {
                            local.innerText = "Sua classificação foi: Obesidade grau II EMAGREÇA";
                        }else{
                                local.innerText = "Sua classificação foi: Obesidade grau III EMAGREÇA IMEDIAMENTE"
                        }
                    }
                }
            }
        }
    }else{
        alert("Ambos os numeros devem ser maior que zero!");
    }
}