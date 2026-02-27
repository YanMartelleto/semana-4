class tarefa{
    titulo: string;
    descricao?: string | undefined; 
    entrada: Date;

    constructor (titulo:string, descricao?:string){
        this.titulo = titulo;
        this.descricao = descricao;
        this.entrada = new Date();
    }
    renderizar (areaSuperior:HTMLDivElement, novoElemento:HTMLLIElement, diminuir:HTMLButtonElement, botaoCheck:HTMLInputElement){
        const novoTitulo = document.createElement ('h3');
        const novaDescricao = document.createElement ('p');
        const dataCriacao = document.createElement ('time');
        novoTitulo.classList.add('titulo');
        novaDescricao.classList.add('descricao');
        dataCriacao.classList.add("dataCriacao");
        
        novoTitulo.textContent = this.titulo;
        novaDescricao.textContent = this.descricao;
        dataCriacao.textContent = this.entrada.toLocaleString(); 

        areaSuperior.appendChild(novoTitulo);
        novoElemento.appendChild(dataCriacao);
        novoElemento.appendChild(novaDescricao);
        
        diminuir.addEventListener ('click', () =>{
            this.esconder(novaDescricao, diminuir, areaSuperior, novoElemento);
        })
        botaoCheck.addEventListener('click', ()=>{
            this.marcarConcluido(novoTitulo, novaDescricao);
        })
    }
     
    esconder(novaDescricao:HTMLParagraphElement, diminuir:HTMLButtonElement, areaSuperior:HTMLDivElement, novoElemento:HTMLLIElement){
            novaDescricao.remove();
            diminuir.remove();
            const aumentar = document.createElement('button')
            areaSuperior.appendChild(aumentar)
            aumentar.classList.add('aumentar');
            aumentar.addEventListener('click', ()=>{
                areaSuperior.appendChild(diminuir);
                aumentar.remove();
                novoElemento.appendChild(novaDescricao);
            })
    }
    
    marcarConcluido(novoTitulo:HTMLHeadElement, novaDescricao:HTMLParagraphElement){
        novoTitulo.classList.toggle('tituloConcluido')
        novaDescricao.classList.toggle('descricaoConcluida')
        
    }
    remover(areaTarefa:HTMLDivElement){
        areaTarefa.remove();
    }
}

const botao = document.querySelector('#novaTarefa') as HTMLButtonElement;
const lista = document.querySelector('#listaTarefas') as HTMLUListElement;

botao.addEventListener('click', () =>{
    const definicaoArea = document.createElement ('div');
    const definicaoTitulo = document.createElement('input');
    const definicaoDescricao = document.createElement ('input');
    const adicionarTarefa = document.createElement ('Button');
    const cancelar = document.createElement ('Button');
    definicaoArea.classList.add('definicaoArea');
    definicaoTitulo.classList.add('definicaoTitulo');
    definicaoDescricao.classList.add('definicaoDescricao');
    adicionarTarefa.classList.add('adicionarTarefa');
    cancelar.classList.add('cancelar');
    
    definicaoTitulo.type = "text";
    definicaoDescricao.type = "text";

    adicionarTarefa.textContent = 'Adicionar Tarefa';
    cancelar.textContent = 'Cancelar';
    definicaoTitulo.placeholder = "Qual a sua tarefa?";
    definicaoDescricao.placeholder = "Descrição da tarefa";

    lista.appendChild(definicaoArea);
    definicaoArea.appendChild(definicaoTitulo);
    definicaoArea.appendChild(definicaoDescricao);
    definicaoArea.appendChild(adicionarTarefa);
    definicaoArea.appendChild(cancelar);
    
    adicionarTarefa.addEventListener ('click', () =>{
        if (definicaoTitulo.value.trim() === ''){
            alert ('Sua tarefa precisa de um título!');
        }
        else{
        const areaTarefa = document.createElement ('div');
        const areaSuperior = document.createElement ('div');
        const novoElemento = document.createElement('li');
        const botaoCheck = document.createElement ('input');
        const diminuir = document.createElement('button');
        const remover = document.createElement('button');
        botaoCheck.type = "Checkbox";
        areaTarefa.classList.add("areaTarefa");
        botaoCheck.classList.add("botaoCheck");
        areaSuperior.classList.add ("areaSuperior");
        diminuir.classList.add('diminuir');
        remover.classList.add ('remover');
        remover.textContent = "Remover tarefa"

        lista.appendChild(areaTarefa);
        areaTarefa.appendChild(novoElemento);
        novoElemento.appendChild(areaSuperior);
        areaSuperior.appendChild(botaoCheck);

        const novaTarefa = new tarefa(definicaoTitulo.value, definicaoDescricao.value);
        novaTarefa.renderizar(areaSuperior, novoElemento, diminuir, botaoCheck);
        areaSuperior.appendChild(diminuir);
        areaTarefa.appendChild(remover);
        remover.addEventListener('click', ()=> {
            novaTarefa.remover(areaTarefa);
        })
        
        definicaoArea.remove();
        }
    }) 
    cancelar.addEventListener ('click', ()=> { 
        definicaoArea.remove();
    })
})

