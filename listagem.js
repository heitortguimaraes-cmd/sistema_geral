if (!localStorage.getItem('sysdevUsuario')) window.location.href = 'index.html';
document.getElementById('boasVindas').textContent = 'Olá, ' + localStorage.getItem('sysdevUsuario');
document.getElementById('btnSair').addEventListener('click', function() { localStorage.removeItem('sysdevUsuario'); window.location.href = 'index.html'; });
function carregarAlunos() {
    const alunos = JSON.parse(localStorage.getItem('sysdevAlunos') || '[]');
    const corpo = document.getElementById('corpoTabela');
    corpo.innerHTML = '';
    document.getElementById('mensagemVazia').style.display = alunos.length ? 'none' : 'block';
    alunos.forEach(function(aluno) {
        const linha = document.createElement('tr');
        [aluno.nome, aluno.email, aluno.telefone, aluno.curso].forEach(function(valor) { const celula = document.createElement('td'); celula.textContent = valor; linha.appendChild(celula); });
        const acao = document.createElement('td');
        const botao = document.createElement('button'); botao.textContent = 'Excluir'; botao.className = 'btn-excluir';
        botao.addEventListener('click', function() { if (confirm('Deseja excluir este aluno?')) { const atualizados = JSON.parse(localStorage.getItem('sysdevAlunos') || '[]').filter(item => item.id !== aluno.id); localStorage.setItem('sysdevAlunos', JSON.stringify(atualizados)); carregarAlunos(); } });
        acao.appendChild(botao); linha.appendChild(acao); corpo.appendChild(linha);
    });
}
carregarAlunos();
