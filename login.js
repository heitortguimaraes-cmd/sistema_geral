document.getElementById('formLogin').addEventListener('submit', function(event) {
    event.preventDefault();
    const usuario = document.getElementById('usuario').value.trim();
    const senha = document.getElementById('senha').value;

    if (usuario === 'admin' && senha === '1234') {
        localStorage.setItem('sysdevUsuario', usuario);
        window.location.href = 'dashboard.html';
    } else {
        document.getElementById('mensagemErro').textContent = 'Usuário ou senha incorretos.';
    }
});
