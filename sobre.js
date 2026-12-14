if (!localStorage.getItem('sysdevUsuario')) window.location.href = 'index.html';
document.getElementById('boasVindas').textContent = 'Olá, ' + localStorage.getItem('sysdevUsuario');
document.getElementById('btnSair').addEventListener('click', function() { localStorage.removeItem('sysdevUsuario'); window.location.href = 'index.html'; });
