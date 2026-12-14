if (!localStorage.getItem('sysdevUsuario')) window.location.href = 'index.html';
document.getElementById('boasVindas').textContent = 'Olá, ' + localStorage.getItem('sysdevUsuario');
document.getElementById('btnSair').addEventListener('click', function() { localStorage.removeItem('sysdevUsuario'); window.location.href = 'index.html'; });
document.getElementById('formAluno').addEventListener('submit', function(event) {
    event.preventDefault();
    const alunos = JSON.parse(localStorage.getItem('sysdevAlunos') || '[]');
    const aluno = { id: Date.now(), nome: document.getElementById('nome').value.trim(), email: document.getElementById('email').value.trim(), telefone: document.getElementById('telefone').value.trim(), curso: document.getElementById('curso').value };
    alunos.push(aluno);
    localStorage.setItem('sysdevAlunos', JSON.stringify(alunos));
    document.getElementById('mensagem').textContent = 'Aluno cadastrado com sucesso!';
    this.reset();
});
