/**
 * ARRAY DE ESTUDANTES (ESTADO DA APLICAÇÃO)
 * Aqui armazenamos todos os estudantes cadastrados.
 * Cada estudante será um objeto (Create, Read, Update, Delete operam aqui).
 */
let estudantes = [];

/**
 * VARIÁVEL PARA IMAGEM
 * Armazena temporariamente a string Base64 da imagem carregada.
 */
let imagemBase64Atual = null;

// Captura dos elementos do DOM (HTML)
const formEstudante = document.getElementById('formEstudante');
const inputFoto = document.getElementById('foto');
const listaCarteirinhas = document.getElementById('listaCarteirinhas');
const fotoPreview = document.getElementById('fotoPreview'); // Captura a imagem de preview

/**
 * EVENTO: UPLOAD DE FOTO
 * Transforma a imagem selecionada em uma string Base64 para podermos
 * exibi-la imediatamente na carteirinha sem precisar de um servidor backend.
 */
inputFoto.addEventListener('change', function (evento) {
    const arquivo = evento.target.files[0]; // Pega o primeiro arquivo
    if (arquivo) {
        const leitor = new FileReader(); // Cria o leitor de arquivos
        leitor.onload = function (e) {
            imagemBase64Atual = e.target.result; // Salva o resultado em base64
            fotoPreview.src = imagemBase64Atual; // Coloca a imagem na tag <img>
            fotoPreview.style.display = 'block'; // Mostra a imagem na tela
        };
        leitor.readAsDataURL(arquivo); // Inicia a leitura
    } else {
        imagemBase64Atual = null;
        fotoPreview.src = '';
        fotoPreview.style.display = 'none'; // Esconde se cancelar a seleção
    }
});

/**
 * C - CREATE & U - UPDATE (CRIAR E ATUALIZAR)
 * Evento disparado ao clicar no botão Salvar do formulário.
 */
formEstudante.addEventListener('submit', function (evento) {
    evento.preventDefault(); // Impede a página de recarregar

    // Captura os valores dos inputs
    const idEdicao = document.getElementById('estudanteId').value;
    const nome = document.getElementById('nome').value;
    const matricula = document.getElementById('matricula').value;
    const dataNasc = document.getElementById('dataNasc').value;
    const estadoCivil = document.getElementById('estadoCivil').value;
    const profissao = document.getElementById('profissao').value;

    // Placeholder de imagem padrão caso o usuário não envie foto
    const imagemPadrao = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzU1NSIgZHk9Ii4zZW0iIHRleHQtYW5jaG9yPSJtaWRkbGUiPlNlbSBGb3RvPC90ZXh0Pjwvc3ZnPg==';

    // Verifica se é uma EDIÇÃO (Update) ou um NOVO CADASTRO (Create)
    if (idEdicao) {
        // UPDATE: Procurar o estudante no array e atualizar seus dados
        const index = estudantes.findIndex(est => est.id === idEdicao);
        if (index !== -1) {
            estudantes[index].nome = nome;
            estudantes[index].matricula = matricula;
            estudantes[index].dataNasc = dataNasc;
            estudantes[index].estadoCivil = estadoCivil;
            estudantes[index].profissao = profissao;
            // Só atualiza a imagem se uma nova foi selecionada, senão mantém a antiga
            if (imagemBase64Atual) {
                estudantes[index].foto = imagemBase64Atual;
            }
        }
    } else {
        // CREATE: Cria um novo objeto de estudante e adiciona ao array
        const novoEstudante = {
            id: Date.now().toString(), // Gera um ID único baseado na data
            foto: imagemBase64Atual ? imagemBase64Atual : imagemPadrao,
            nome: nome,
            matricula: matricula,
            dataNasc: dataNasc,
            estadoCivil: estadoCivil,
            profissao: profissao
        };
        estudantes.push(novoEstudante);
    }

    // Limpa o formulário, reseta a imagem temporária e renderiza as carteirinhas novamente
    resetarFormulario();
    renderizarCarteirinhas();
});

/**
 * R - READ (LER / EXIBIR)
 * Função responsável por varrer o array de estudantes e gerar
 * o HTML (as carteirinhas) na tela.
 */
function renderizarCarteirinhas() {
    // Limpa o container antes de renderizar para não duplicar
    listaCarteirinhas.innerHTML = '';

    // Loop por cada estudante cadastrado no array
    estudantes.forEach(estudante => {
        // Monta o elemento HTML da carteirinha
        const card = document.createElement('div');
        card.className = 'card';

        // Estrutura visual exigida no protótipo (cabeçalho, foto, info, botões)
        card.innerHTML = `
                    <div class="card-header">Carteira Estudantil</div>
                    <div class="card-body">
                        <img src="${estudante.foto}" class="card-photo" alt="Foto de ${estudante.nome}">
                        <div class="card-info">
                            <span class="nome-destaque">${estudante.nome}</span>
                            <span>Matrícula: ${estudante.matricula}</span>
                            <span>Nasc: ${estudante.dataNasc}</span>
                            <span>${estudante.estadoCivil}</span>
                            <span>${estudante.profissao}</span>
                        </div>
                    </div>
                    <div class="card-actions">
                        <button class="btn-editar" onclick="editarEstudante('${estudante.id}')">Editar</button>
                        <button class="btn-excluir" onclick="excluirEstudante('${estudante.id}')">Excluir</button>
                    </div>
                `;

        // Adiciona a carteirinha criada dentro do container na tela
        listaCarteirinhas.appendChild(card);
    });
}

/**
 * U - UPDATE (PREPARAÇÃO PARA EDIÇÃO)
 * Busca os dados do estudante pelo ID e preenche o formulário
 * para que o usuário possa alterar.
 */
function editarEstudante(id) {
    // Encontra o estudante no array
    const estudante = estudantes.find(est => est.id === id);

    if (estudante) {
        // Preenche os campos do form com os dados existentes
        document.getElementById('estudanteId').value = estudante.id;
        document.getElementById('nome').value = estudante.nome;
        document.getElementById('matricula').value = estudante.matricula;
        document.getElementById('dataNasc').value = estudante.dataNasc;
        document.getElementById('estadoCivil').value = estudante.estadoCivil;
        document.getElementById('profissao').value = estudante.profissao;

        // Mostra a foto atual do estudante no preview ao editar
        imagemBase64Atual = estudante.foto;
        fotoPreview.src = estudante.foto;
        fotoPreview.style.display = 'block';

        // Rola a tela suavemente para cima, até o formulário
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Altera o texto do botão para indicar que é uma atualização
        document.getElementById('btnSalvar').innerText = 'Atualizar';
    }
}

/**
 * D - DELETE (EXCLUIR)
 * Remove um estudante do array com base no ID.
 */
function excluirEstudante(id) {
    // Filtra o array, mantendo apenas os estudantes que NÃO tem o ID passado
    estudantes = estudantes.filter(est => est.id !== id);

    // Re-renderiza a lista para refletir a exclusão na tela
    renderizarCarteirinhas();

    // Se o usuário excluiu o registro que estava editando, limpa o form
    if (document.getElementById('estudanteId').value === id) {
        resetarFormulario();
    }
}

/**
 * FUNÇÃO AUXILIAR: LIMPAR FORMULÁRIO
 * Reseta todos os campos, variáveis de controle e textos após salvar ou cancelar.
 */
function resetarFormulario() {
    formEstudante.reset(); // Limpa inputs nativamente
    document.getElementById('estudanteId').value = ''; // Limpa o ID escondido
    imagemBase64Atual = null; // Reseta a imagem salva na memória
    fotoPreview.src = ''; // Limpa o preview da foto
    fotoPreview.style.display = 'none'; // Esconde a caixinha do preview
    document.getElementById('btnSalvar').innerText = 'Salvar'; // Volta o botão ao normal
}

// Renderiza a lista vazia ao carregar a página
renderizarCarteirinhas();