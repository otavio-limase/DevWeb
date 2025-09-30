console.log("Teste de funcionamento: Ok!")

function getAvatar() {
    fetch("https://randomuser.me/api/?results=5")
        .then((respFectch) => respFectch.json())
        .then((respJSON) => geraTabelaAvatar(respJSON.results))
}

function geraTabelaAvatar(avatares) {
    let container = document.getElementById("respAPI")
    let tabela = document.createElement("table")
    let titulo = document.createElement("caption")
    titulo.innerText = "Lista de avatares"
    tabela.appendChild(titulo)
    container.appendChild(tabela)

    let cabecalhoTabela = document.createElement("thead")
    let linhaCabecalho = document.createElement("tr")
    let tituloCabecalho1 = document.createElement("th")
    tituloCabecalho1.innerText = "Nome da pessoa"
    let tituloCabecalho2 = document.createElement("th")
    tituloCabecalho2.innerText = "E-mail da pessoa"
    linhaCabecalho.appendChild(tituloCabecalho1)
    linhaCabecalho.appendChild(tituloCabecalho2)
    cabecalhoTabela.appendChild(linhaCabecalho)
    tabela.appendChild(cabecalhoTabela)

    let corpoTabela = document.createElement("tbody")
    avatares.forEach(pessoa => {
        let linhaDados = document.createElement("tr")
        let nomePessoa = document.createElement("td")
        nomePessoa.innerText = pessoa.name.first
        let email = document.createElement("td")
        email.innerText = pessoa.email
        linhaDados.appendChild(nomePessoa)
        linhaDados.appendChild(email)
        corpoTabela.appendChild(linhaDados)

    });
    tabela.appendChild(corpoTabela)

}