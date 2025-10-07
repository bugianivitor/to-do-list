
const nomeUsuario = document.querySelector('input#usuario');
const botaoConfirmar = document.querySelector('button#confirmar-usuario')
let relacaoUsuarios = JSON.parse(localStorage.getItem("Usuarios")) || []
const tituloBoasVindas = document.querySelector('h1#boas-vindas');
const tituloConectese = document.querySelector('h1#cadastro');

window.addEventListener('load', () => {
    if (relacaoUsuarios == []) {
            tituloBoasVindas.style.display = 'none'
            tituloConectese.style.display = 'block'        
    } else {
        for (let n = 0; n <= relacaoUsuarios.length; n++) {
        if (relacaoUsuarios[n].Ativo === "Sim") {
            tituloBoasVindas.text = tituloBoasVindas.innerText + relacaoUsuarios[n].Nome + "!"
            tituloConectese.style.display = 'none'
            return
        } else if (relacaoUsuarios[n].Ativo === "Não" || relacaoUsuarios == []) {
            tituloBoasVindas.style.display = 'none'
            tituloConectese.style.display = 'block'
        }
    }
    }
})

botaoConfirmar.addEventListener('click', () => {
    if (nomeUsuario.value.trim() === '') {
        alert('Primeiro, digite um usuário.');
    } else {
        alert('O seu nome é, ' + nomeUsuario.value);
        relacaoUsuarios.push({"Nome": nomeUsuario.value, "Ativo": "Sim"});
        localStorage.setItem("Usuarios", JSON.stringify(relacaoUsuarios));
    }
})