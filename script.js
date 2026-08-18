const nome = document.getElementById('nome');
const card = document.getElementById('card');

card.addEventListener('click', criarTitulo);


function criarTitulo(){
    // Atalho para criar um novo titulo
const novoTitulo = document.createElement('h2');
// Incluir conteúdo no titulo 
novoTitulo.textContent = nome.value;
//Incluir elemento criado na pagina html
card.appendChild(novoTitulo);
}

const button = document.getElementById('btn-tarefa');
const ListaTarefas = document.getElementById('ListaTarefas');

ListaTarefas.addEventListener('Click',criarTarefa);

function criarTarefa(){
const novaTarefa = document.createElement('li');
novaTarefa.textContent = nome.value;
ListaTarefas.appendChild(novaTarefa);
}
