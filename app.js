var tarefa = /** @class */ (function () {
    function tarefa(titulo, descricao) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.entrada = new Date();
    }
    tarefa.prototype.renderizar = function (areaSuperior, novoElemento, diminuir, botaoCheck) {
        var _this = this;
        var novoTitulo = document.createElement('h3');
        var novaDescricao = document.createElement('p');
        var dataCriacao = document.createElement('time');
        novoTitulo.classList.add('titulo');
        novaDescricao.classList.add('descricao');
        dataCriacao.classList.add("dataCriacao");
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
        aumentar.classList.add('aumentar');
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
    tarefa.prototype.remover = function (areaTarefa) {
        areaTarefa.remove();
    };
    return tarefa;
}());
var botao = document.querySelector('#novaTarefa');
var lista = document.querySelector('#listaTarefas');
botao.addEventListener('click', function () {
    var definicaoArea = document.createElement('div');
    var definicaoTitulo = document.createElement('input');
    var definicaoDescricao = document.createElement('input');
    var adicionarTarefa = document.createElement('Button');
    var cancelar = document.createElement('Button');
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
    adicionarTarefa.addEventListener('click', function () {
        if (definicaoTitulo.value.trim() === '') {
            alert('Sua tarefa precisa de um título!');
        }
        else {
            var areaTarefa_1 = document.createElement('div');
            var areaSuperior = document.createElement('div');
            var novoElemento = document.createElement('li');
            var botaoCheck = document.createElement('input');
            var diminuir = document.createElement('button');
            var remover = document.createElement('button');
            botaoCheck.type = "Checkbox";
            areaTarefa_1.classList.add("areaTarefa");
            botaoCheck.classList.add("botaoCheck");
            areaSuperior.classList.add("areaSuperior");
            diminuir.classList.add('diminuir');
            remover.classList.add('remover');
            remover.textContent = "Remover tarefa";
            lista.appendChild(areaTarefa_1);
            areaTarefa_1.appendChild(novoElemento);
            novoElemento.appendChild(areaSuperior);
            areaSuperior.appendChild(botaoCheck);
            var novaTarefa_1 = new tarefa(definicaoTitulo.value, definicaoDescricao.value);
            novaTarefa_1.renderizar(areaSuperior, novoElemento, diminuir, botaoCheck);
            areaSuperior.appendChild(diminuir);
            areaTarefa_1.appendChild(remover);
            remover.addEventListener('click', function () {
                novaTarefa_1.remover(areaTarefa_1);
            });
            definicaoArea.remove();
        }
    });
    cancelar.addEventListener('click', function () {
        definicaoArea.remove();
    });
});
