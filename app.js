//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
// Array que vai armazenar os nomes
let amigos = [];

// Função para adicionar um amigo
function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    // Validação
    if (nome === "") {
        alert("Por favor, insira um nome.");
        return;
    }

    // Adiciona ao array
    amigos.push(nome);

    // Atualiza lista
    atualizarLista();

    // Limpa o campo
    input.value = "";
}

// Função para atualizar a lista no HTML
function atualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // limpa antes de recriar

    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

// Função para sortear um amigo
function sortearAmigo() {
    const resultado = document.getElementById("resultado");

    // Validação
    if (amigos.length === 0) {
        alert("Adicione pelo menos um nome antes de sortear.");
        return;
    }

    // Índice aleatório
    const indice = Math.floor(Math.random() * amigos.length);
    const sorteado = amigos[indice];

    // Exibe resultado
    resultado.innerHTML = `<li>O amigo sorteado é: <strong>${sorteado}</strong></li>`;
}
