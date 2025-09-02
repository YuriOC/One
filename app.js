let amigos = [];

function adicionarAmigo() {
    let nome = document.getElementById('amigo').value;

    if (nome.length == 0) {
        window.alert('Insira um valor valido');
    }
    else {
        amigos.push(nome);
        limparCampo();
    }

    atualizarLista();
}

function atualizarLista() {
    let lista = document.getElementById('listaAmigos');

    lista.innerHTML = "";

    for (let i = 0; i < amigos.length; i++) {
        lista.innerHTML += `<li>${amigos[i]}<li/>`
    }
}

function limparCampo() {
    nome = document.getElementById('amigo');
    nome.value = '';
}

function sortearAmigo() {

    if (amigos.length == 0) {

        window.alert('Adicione nomes antes de sortear');

    } else {

        let numero = parseInt(Math.random() * amigos.length);

        let escolhido = amigos[numero];

        let resultado = document.getElementById('resultado');

        let lista = document.getElementById('listaAmigos');

        lista.innerHTML = "";

        resultado.innerHTML = `O sorteado foi: ${escolhido}`;
    }


}
