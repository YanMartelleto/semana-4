var tarefa = /** @class */ (function () {
    function tarefa(titulo, descricao) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.concluida = false;
        this.entrada = new Date();
    }
    tarefa.prototype.renderizar = function () {
        var novoElemento = document.createElement('li');
        var novoTitulo = document.createElement('h2');
        var novaDescricao = document.createElement('p');
        novoTitulo.textContent = this.titulo;
        novaDescricao.textContent = this.descricao;
        lista.appendChild(novoElemento);
        novoElemento.appendChild(novoTitulo);
        novoElemento.appendChild(novaDescricao);
    };
    return tarefa;
}());
var botao = document.querySelector('#novaTarefa');
var lista = document.querySelector('#listaTarefas');
var definicao = document.querySelector('#definicaoTarefa');
botao.addEventListener('click', function () {
    var definicaoTitulo = document.createElement('input');
    var definicaoDescricao = document.createElement('input');
    var adicionarTarefa = document.createElement('Button');
    var cancelar = document.createElement('Button');
    adicionarTarefa.textContent = 'Adicionar Tarefa';
    cancelar.textContent = 'Cancelar';
    definicao.appendChild(definicaoTitulo);
    definicao.appendChild(definicaoDescricao);
    definicao.appendChild(adicionarTarefa);
    definicao.appendChild(cancelar);
    adicionarTarefa.addEventListener('click', function () {
        var novaTarefa = new tarefa(definicaoTitulo.value, definicaoDescricao.value);
        novaTarefa.renderizar();
        definicaoTitulo.remove();
        definicaoDescricao.remove();
        adicionarTarefa.remove();
        cancelar.remove();
    });
    cancelar.addEventListener('click', function () {
        definicaoTitulo.remove();
        definicaoDescricao.remove();
        adicionarTarefa.remove();
        cancelar.remove();
    });
});
