console.log("Arquivos JS")
console.log("Teste Documento")

//

let aux = "Texto";
var temp = "Outro Texto";

console.log(aux);
console.log(temp);

aux = 123 + 456 + '3';

console.log(aux);

const nome = "UNIFEI"

console.log(nome);

// funções
function soma(num1, num2){
    let resp = num1 + num2;
    console.log("A soma é: ", resp)
}

console.log(soma(10, 20));

function subtrai(n1, n2) {
    let resp = n1 - n2;
    return resp;
}

let conta = subtrai(100, 50);
console.log(conta);

// // funcção anonima
// setTimeout(function(){
//     console.log ("Mensagem do temporizador. BOOOOOOMMMM!!")
// }, 3000)

// console.log("Fim do arquivo")

// // arrow function
// setTimeout(() => {
//     console.log("Aula importante");
//     return 'x'
// }, 2000);

// function mostra(){
//     let calc = 200 + 300
//     alert("EXPLODIU");
// }

// ARRAYS ou VETORES

// let nomes = [];

// nomes.push("Ana");
// nomes.push("Felipe");
// nomes[4] = "Manoel Bandeira";
// nomes[-1] = "João";
// nomes.push(123);
// nomes.push(2342.45)

// let copia1 = ["texto", ...nomes];
// let copia2 = ["Texto", nomes]

// console.log(nomes);


// console.log("Tamanho do vetor: ", nomes.length);

// console.log(nomes[0]);
// console.log(nomes[4]);
// console.log(copia1);
// console.log("Tamanho da copia um e: ", copia1.length);
// console.log(copia2);
// console.log("Tamanho da copia dois e: ", copia2.length);

// let materiais = ["lápis", "borracha", "caneta", "papel"];

// console.log(materiais);
// let excluido = materiais.pop();
// console.log(excluido);
// console.log(materiais);
// delete materiais[0];
// console.log(materiais);

let lixo = nomes.splice(1, 2);
console.log(lixo);
console.log(materiais);

let compras = ["Sapato", "Bolsa", "Carteira", "Tênis"];

for(let cont = 0; cont < compras.length; cont++){
    console.log("Item", compras[cont], "posicao", cont);
}

for(let Item of compras){
    console.log("prod: ", Item);
}