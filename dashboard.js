if (!localStorage.getItem('sysdevUsuario')) {
    window.location.href = 'index.html';
}
const usuarioLogado = localStorage.getItem('sysdevUsuario') || 'Usuário';
document.getElementById('boasVindas').textContent = 'Olá, ' + usuarioLogado;
const alunos = JSON.parse(localStorage.getItem('sysdevAlunos') || '[]');
document.getElementById('totalAlunos').textContent = alunos.length;
document.getElementById('btnSair').addEventListener('click', function() {
    localStorage.removeItem('sysdevUsuario');
    window.location.href = 'index.html';
});
