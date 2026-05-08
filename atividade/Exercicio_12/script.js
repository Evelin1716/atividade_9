function verificar() {
let idade = document.getElementById('idade').value;

if(idade >= 18) {
document.getElementById('msg').innerHTML = 'Maior de idade';
} else {
document.getElementById('msg').innerHTML = 'Menor de idade';
}
}