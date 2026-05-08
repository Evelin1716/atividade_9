let valor = 0;

function atualizar() {
document.getElementById('contador').innerHTML = valor;
}

function aumentar() {
valor++;
atualizar();
}

function diminuir() {
valor--;
atualizar();
}

function zerar() {
valor = 0;
atualizar();
}