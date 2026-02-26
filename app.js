var tarefa = /** @class */ (function () {
    function tarefa(titulo, descricao) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.concluida = false;
        this.entrada = new Date();
    }
    tarefa.prototype.renderizar = function (areaSuperior, novoElemento, diminuir, botaoCheck) {
        var _this = this;
        var novoTitulo = document.createElement('h2');
        var novaDescricao = document.createElement('p');
        var dataCriacao = document.createElement('time');
        dataCriacao.className = "dataCriacao";
        novoTitulo.textContent = this.titulo;
        novaDescricao.textContent = this.descricao;
        dataCriacao.textContent = this.entrada.toLocaleString();
        areaSuperior.appendChild(novoTitulo);
        novoElemento.appendChild(dataCriacao);
        novoElemento.appendChild(novaDescricao);
        diminuir.addEventListener('click', function () {
            _this.esconder(novaDescricao, diminuir, areaSuperior, novoElemento);
        });
        botaoCheck.addEventListener('click', function () {
            _this.marcarConcluido(novoTitulo, novaDescricao);
        });
    };
    tarefa.prototype.esconder = function (novaDescricao, diminuir, areaSuperior, novoElemento) {
        novaDescricao.remove();
        diminuir.remove();
        var aumentar = document.createElement('button');
        areaSuperior.appendChild(aumentar);
        aumentar.addEventListener('click', function () {
            areaSuperior.appendChild(diminuir);
            aumentar.remove();
            novoElemento.appendChild(novaDescricao);
        });
    };
    tarefa.prototype.marcarConcluido = function (novoTitulo, novaDescricao) {
        novoTitulo.classList.toggle('tituloConcluido');
        novaDescricao.classList.toggle('descricaoConcluida');
    };
    return tarefa;
}());
var botao = document.querySelector('#novaTarefa');
var lista = document.querySelector('#listaTarefas');
var definicao = document.querySelector('#definicaoTarefa');
botao.addEventListener('click', function () {
    var definicaoArea = document.createElement('div');
    var definicaoTitulo = document.createElement('input');
    var definicaoDescricao = document.createElement('input');
    var adicionarTarefa = document.createElement('Button');
    var cancelar = document.createElement('Button');
    adicionarTarefa.textContent = 'Adicionar Tarefa';
    cancelar.textContent = 'Cancelar';
    definicao.appendChild(definicaoArea);
    definicaoArea.appendChild(definicaoTitulo);
    definicaoArea.appendChild(definicaoDescricao);
    definicaoArea.appendChild(adicionarTarefa);
    definicaoArea.appendChild(cancelar);
    adicionarTarefa.addEventListener('click', function () {
        var areaTarefa = document.createElement('div');
        var areaSuperior = document.createElement('div');
        var novoElemento = document.createElement('li');
        var botaoCheck = document.createElement('button');
        var diminuir = document.createElement('button');
        areaTarefa.className = "areaTarefa";
        botaoCheck.className = "botaoCheck";
        areaSuperior.className = "areaSuperior";
        lista.appendChild(areaTarefa);
        areaTarefa.appendChild(novoElemento);
        novoElemento.appendChild(areaSuperior);
        areaSuperior.appendChild(botaoCheck);
        var novaTarefa = new tarefa(definicaoTitulo.value, definicaoDescricao.value);
        novaTarefa.renderizar(areaSuperior, novoElemento, diminuir, botaoCheck);
        areaSuperior.appendChild(diminuir);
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
