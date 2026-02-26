class tarefa{
    titulo: string;
    descricao?: string | undefined;
    concluida: boolean; 
    entrada: Date;

    constructor (titulo:string, descricao?:string){
        this.titulo = titulo;
        this.descricao = descricao;
        this.concluida = false;
        this.entrada = new Date();
    }
    renderizar (areaSuperior:HTMLDivElement, novoElemento:HTMLLIElement, diminuir:HTMLButtonElement, botaoCheck:HTMLButtonElement){
        const novoTitulo = document.createElement ('h2');
        const novaDescricao = document.createElement ('p');
        const dataCriacao = document.createElement ('time');
        dataCriacao.className = "dataCriacao";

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
            aumentar.addEventListener('click', ()=>{
                areaSuperior.appendChild(diminuir);
                aumentar.remove();
                novoElemento.appendChild(novaDescricao);
            })}
    marcarConcluido(novoTitulo:HTMLHeadElement, novaDescricao:HTMLParagraphElement){
        novoTitulo.classList.toggle('tituloConcluido')
        novaDescricao.classList.toggle('descricaoConcluida')
        
    }
}

const botao = document.querySelector('#novaTarefa') as HTMLButtonElement;
const lista = document.querySelector('#listaTarefas') as HTMLUListElement;
const definicao = document.querySelector ('#definicaoTarefa') as HTMLDivElement;

botao.addEventListener('click', () =>{
    const definicaoArea = document.createElement ('div');
    const definicaoTitulo = document.createElement('input');
    const definicaoDescricao = document.createElement ('input');
    const adicionarTarefa = document.createElement ('Button');
    const cancelar = document.createElement ('Button');
    adicionarTarefa.textContent = 'Adicionar Tarefa';
    cancelar.textContent = 'Cancelar';
    
    definicao.appendChild(definicaoArea);
    definicaoArea.appendChild(definicaoTitulo);
    definicaoArea.appendChild(definicaoDescricao);
    definicaoArea.appendChild(adicionarTarefa);
    definicaoArea.appendChild(cancelar);
    
    adicionarTarefa.addEventListener ('click', () =>{
        const areaTarefa = document.createElement ('div');
        const areaSuperior = document.createElement ('div');
        const novoElemento = document.createElement('li');
        const botaoCheck = document.createElement ('button');
        const diminuir = document.createElement('button');

        areaTarefa.className = "areaTarefa";
        botaoCheck.className = "botaoCheck";
        areaSuperior.className= "areaSuperior";

        lista.appendChild(areaTarefa);
        areaTarefa.appendChild(novoElemento);
        novoElemento.appendChild(areaSuperior);
        areaSuperior.appendChild(botaoCheck);

        const novaTarefa = new tarefa(definicaoTitulo.value, definicaoDescricao.value);
        novaTarefa.renderizar(areaSuperior, novoElemento, diminuir, botaoCheck);
        areaSuperior.appendChild(diminuir);
        
        definicaoTitulo.remove();
        definicaoDescricao.remove();
        adicionarTarefa.remove();
        cancelar.remove();
    })
    cancelar.addEventListener ('click', ()=> { 
        definicaoTitulo.remove();
        definicaoDescricao.remove();
        adicionarTarefa.remove();
        cancelar.remove();
    })
})

