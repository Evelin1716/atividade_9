function adicionar() {
let tarefa = document.getElementById('tarefa').value;

let item = document.createElement('li');
item.innerHTML = tarefa;

document.getElementById('lista').appendChild(item);
}