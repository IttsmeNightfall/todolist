const button = document.querySelector('.button-add-task')
const input = document.querySelector('.input-task')
const listaCompleta = document.querySelector('.task-list')
const tasks = listaCompleta.querySelectorAll(".task")

let minhaListaDeItens = [];

function adicionarNovaTarefa() {
    minhaListaDeItens.push({
        tarefa: input.value,
        concluida: false
    });


    input.value = '';
    mostrarTarefas();
}

function mostrarTarefas() {
    let novaLi = '';

    minhaListaDeItens.forEach((tarefa, index) => {
        novaLi += `
            <li class="task ${tarefa.concluida ? 'done' : ''} " draggable="true">
                <div class="details">
                    <img src="img/check.svg" alt="checked" onclick="concluirTarefa(${index})">
                    <p>${tarefa.tarefa}</p>
                    <img src="img/delete.svg" alt="delete" onclick="deletarTarefa(${index})">
                </div>
                <i class="uil uil-draggabledots"></i>
            </li>
        `;
    });

    listaCompleta.innerHTML = novaLi;
    localStorage.setItem('lista', JSON.stringify(minhaListaDeItens));
}

function concluirTarefa(index) {
    minhaListaDeItens[index].concluida = !minhaListaDeItens[index].concluida;
    mostrarTarefas();
}

function deletarTarefa(index) {
    minhaListaDeItens.splice(index, 1);
    mostrarTarefas();
}

function recarregarTarefas() {
    const tarefasDoLocalStorage = localStorage.getItem('lista');
    if (tarefasDoLocalStorage) {
        minhaListaDeItens = JSON.parse(tarefasDoLocalStorage);
    }
    mostrarTarefas();
}

input.addEventListener("keydown", function (event) {
    if (event.keyCode === 13) {
        event.preventDefault();
        document.querySelector('.button-add-task').click();
    }
});

//Mudar as tarefas da coluna

tasks.forEach(task => {
    task.addEventListener("dragstart", () => {
        setTimeout(() => task.classList.add("dragging"), 0);
    });
   
    task.addEventListener("dragend", () => task.classList.remove("dragging"));
});

function initlistaCompleta(e) {
    e.preventDefault();
    const draggingItem = document.querySelector(".dragging");
    if (!draggingItem) return;

    let siblings = [...listaCompleta.querySelectorAll(".task:not(.dragging)")];

    let nextSibling = siblings.find(sibling => {
        return e.clientY <= sibling.offsetTop + sibling.offsetHeight / 2;
    });

    if (nextSibling) {
        const nextIndex = siblings.indexOf(nextSibling);
        listaCompleta.insertBefore(draggingItem, nextSibling);
        
        const draggingIndex = minhaListaDeItens.findIndex(item => item.tarefa === draggingItem.textContent.trim());
        const movedItem = minhaListaDeItens.splice(draggingIndex, 1)[0];
        minhaListaDeItens.splice(nextIndex, 0, movedItem);
    } else {
        listaCompleta.appendChild(draggingItem);
        
        const draggingIndex = minhaListaDeItens.findIndex(item => item.tarefa === draggingItem.textContent.trim());
        const movedItem = minhaListaDeItens.splice(draggingIndex, 1)[0];
        minhaListaDeItens.push(movedItem);
    }
}


listaCompleta.addEventListener("dragstart", (e) => {
    const draggingItem = e.target.closest(".task");
    if (!draggingItem) return;
     
    setTimeout(() => {
        draggingItem.classList.add("dragging");
    }, 0);
    
});

listaCompleta.addEventListener("dragend", (e) => {
    const draggingItem = document.querySelector(".dragging");
    if (!draggingItem) return;
    
    
    draggingItem.classList.remove("dragging");
    mostrarTarefas();
});

recarregarTarefas();
button.addEventListener('click', adicionarNovaTarefa);
listaCompleta.addEventListener("dragover", initlistaCompleta);
listaCompleta.addEventListener("dragenter", e => e.preventDefault());