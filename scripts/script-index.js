// 1. Adicionando tarefas

const botaoAdicionar = document.querySelector('button[type="submit"]');
const inputTarefa = document.querySelector('input#task-name');
const listaTarefas = document.querySelector('ul');
let historicoTarefas = JSON.parse(localStorage.getItem('Tarefas')) || []

window.addEventListener('load', () => {
    for (let tarefa of historicoTarefas) {
        const id = tarefa.Id
        const nomeTarefa = tarefa.Nome
        const feito = tarefa.Feito

        const label = document.createElement('label')
        const li = document.createElement('li');
        const checkbox = document.createElement('input');
        const descricaoTarefa = document.createTextNode(nomeTarefa);
        const botaoDeletar = document.createElement('input')

        checkbox.type = 'checkbox'
        checkbox.checked = feito
        checkbox.id = 'task-' + id

        li.id = id;
        label.setAttribute('for','task-' + id);
        botaoDeletar.type = 'button';
        botaoDeletar.id = 'task-delete'
        botaoDeletar.value = 'Excluir'

        if (checkbox.checked) {
            li.style.textDecoration = 'line-through'
         } else {
            li.style.textDecoration = 'none'
            }

        listaTarefas.appendChild(label)
        label.appendChild(li);
        li.appendChild(checkbox);
        li.appendChild(descricaoTarefa);
        li.appendChild(botaoDeletar)

        botaoDeletar.addEventListener('click', () => {
    // delete aquela linha li
        listaTarefas.removeChild(label)
        const tarefasFiltradas = historicoTarefas.filter(tarefa => tarefa.Id !== id)
        historicoTarefas = tarefasFiltradas
        console.log(historicoTarefas)

        localStorage.setItem('Tarefas',JSON.stringify(historicoTarefas));
        })

        checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
        li.style.textDecoration = 'line-through'
    } else {
        li.style.textDecoration = 'none'
    }   const atualizacaoFeito = historicoTarefas.find(tarefa => tarefa.Id === id)
        atualizacaoFeito.Feito = checkbox.checked
        console.log(atualizacaoFeito)

        localStorage.setItem('Tarefas',JSON.stringify(historicoTarefas));
})

}
    })
    
botaoAdicionar.addEventListener('click', () => {
    let nomeTarefa = inputTarefa.value.trim();
    if (nomeTarefa === '') {
        alert('Primeiro, digite o nome da tarefa.')
        return
    } else {

// Criação do funcionamento principal ⬇️⬇️
        const id = new Date().getTime();
        const label = document.createElement('label')
        const li = document.createElement('li');
        const checkbox = document.createElement('input');
        const descricaoTarefa = document.createTextNode(nomeTarefa);
        const botaoDeletar = document.createElement('input')
        checkbox.type = 'checkbox'
        checkbox.checked = false
        checkbox.id = 'task-' + id
        li.id = id;
        label.setAttribute('for','task-' + id);
        botaoDeletar.type = 'button';
        botaoDeletar.id = 'task-delete'
        botaoDeletar.value = 'Excluir'

        listaTarefas.appendChild(label)
        label.appendChild(li);
        li.appendChild(checkbox);
        li.appendChild(descricaoTarefa);
        li.appendChild(botaoDeletar)
        
        historicoTarefas.push({"Id": id, "Nome": nomeTarefa, "Feito": false})

        inputTarefa.value = '';
        inputTarefa.focus();
        

// Criacao do botao de deletar
        botaoDeletar.addEventListener('click', () => {
            // delete aquela linha li
            listaTarefas.removeChild(label)
            const tarefasFiltradas = historicoTarefas.filter(tarefa => tarefa.Id !== id)
            historicoTarefas = tarefasFiltradas
            console.log(historicoTarefas)

            localStorage.setItem('Tarefas',JSON.stringify(historicoTarefas));
        })
// riscando as tarefas e lembrando disso
        checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
                li.style.textDecoration = 'line-through'
            } else {
                li.style.textDecoration = 'none'
            }   const atualizacaoFeito = historicoTarefas.find(tarefa => tarefa.Id === id)
                atualizacaoFeito.Feito = checkbox.checked
                console.log(atualizacaoFeito)

                localStorage.setItem('Tarefas',JSON.stringify(historicoTarefas));
        })

    }
})
/*Limpar o localStorage 
const limpLS = document.querySelector('input#limparLocalStorage');
limpLS.addEventListener('click', () => {
    JSON.parse(localStorage.removeItem('Tarefas'))
})*/
    
/*
[] exibir o texto de cadastro e ocultar o de boas vindas
[] saber que apertou o botão
[] ler e guardar o valor do input

[] exibir o texto de boas vindas e ocultar o de cadastro
*/