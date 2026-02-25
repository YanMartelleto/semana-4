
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
    renderizar (){
        const novoElemento = document.createElement('li');
        const novoTitulo = document.createElement ('h2');
        const novaDescricao = document.createElement ('p');
        novoTitulo.textContent = this.titulo;
        novaDescricao.textContent = this.descricao;
        lista.appendChild(novoElemento);
        novoElemento.appendChild(novoTitulo);
        novoElemento.appendChild(novaDescricao);
    }

}
const botao = document.querySelector('#novaTarefa') as HTMLButtonElement;
const lista = document.querySelector('#listaTarefas') as HTMLUListElement;
const definicao = document.querySelector('#definicaoTarefa') as HTMLDivElement; 

botao.addEventListener('click', () =>{
    const definicaoTitulo = document.createElement('input');
    const definicaoDescricao = document.createElement ('input');
    const adicionarTarefa = document.createElement ('Button');
    const cancelar = document.createElement ('Button');
    adicionarTarefa.textContent = 'Adicionar Tarefa';
    cancelar.textContent = 'Cancelar';
    
    definicao.appendChild(definicaoTitulo);
    definicao.appendChild(definicaoDescricao);
    definicao.appendChild(adicionarTarefa);
    definicao.appendChild(cancelar);
    
    adicionarTarefa.addEventListener ('click', () =>{
        const novaTarefa = new tarefa(definicaoTitulo.value, definicaoDescricao.value);
        novaTarefa.renderizar();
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


