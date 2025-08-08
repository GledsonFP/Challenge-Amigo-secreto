// Lista para armazenar os nomes dos amigos
let listaDeAmigos = [];

// Função para adicionar amigo à lista
function adicionarAmigo() {
    const input = document.getElementById('amigo');
    const nome = input.value.trim();

    if (nome === '') {
        alert('Por favor, insira um nome válido.');
        return;
    }

    // Adiciona à lista e limpa o input
    listaDeAmigos.push(nome);
    input.value = '';
    input.focus();

    atualizarListaVisual();
}

// Atualiza visualmente a lista de amigos
function atualizarListaVisual() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';

    listaDeAmigos.forEach((nome, index) => {
        const item = document.createElement('li');
        item.textContent = `${index + 1}. ${nome}`;
        lista.appendChild(item);
    });
}

// Função para sortear um amigo aleatoriamente
function sortearAmigo() {
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = ''; // Limpa resultados anteriores

    if (listaDeAmigos.length === 0) {
        alert('A lista está vazia. Adicione pelo menos um nome para sortear.');
        return;
    }

    const indiceSorteado = Math.floor(Math.random() * listaDeAmigos.length);
    const nomeSorteado = listaDeAmigos[indiceSorteado];

    const itemResultado = document.createElement('li');
    itemResultado.textContent = `🎉 O amigo secreto sorteado é: ${nomeSorteado}! 🎉`;
    resultado.appendChild(itemResultado);
}
