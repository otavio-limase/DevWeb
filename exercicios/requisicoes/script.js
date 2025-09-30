console.log("Arquivo js funcionando");

function getUsers(){
    fetch("https://jsonplaceholder.typicode.com/users")
        .then((respFetch) => respFetch.json())//caminho de sucesso
        .then((respJson) => mostraUsuarios(respJson))
        .catch( (errorFetch) => console.log(errorFetch))//caminho de erro
        
}

function mostraUsuarios(usuarios){
    let resp = document.getElementById("respUsuarios")
    usuarios.forEach((item) => {
        let paragrafo = document.createElement("p")
        paragrafo.innerText = item.name
        resp.appendChild(paragrafo)
    });
}

function getProducts(){
    fetch('https://fakestoreapi.com/products')
        .then((respFetch) => respFetch.json())            
        .then((respJson) => mostrarProdutos(respJson))
        .catch((error) => console.log(error))
}

function mostrarProdutos(produtos){
    let local = document.getElementById("respProdutos")
    produtos.forEach( (prod) =>{
        let agrupador = document.createElement("div")
        let paragrafo = document.createElement("span")
        paragrafo.innerText = prod.title
        let paragrafo2 =  document.createElement("span")
        paragrafo2.innerText = prod.price
        agrupador.appendChild(paragrafo)
        agrupador.appendChild(paragrafo2)
        local.appendChild(agrupador)
        

    })
}

async function dadosPessoais(){
    let respFetch = await fetch("https://randomuser.me/api/")
    let respJson = await respFetch.json()
    console.log(respJson.results)
}