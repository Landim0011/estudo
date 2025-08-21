// Tema
let darkTheme = true;
function toggleTheme() {
    darkTheme = !darkTheme;
    if (darkTheme) {
        document.body.style.backgroundColor = getComputedStyle(document.documentElement).getPropertyValue('--bg-color');
        document.body.style.color = getComputedStyle(document.documentElement).getPropertyValue('--text-color');
    } else {
        document.body.style.backgroundColor = getComputedStyle(document.documentElement).getPropertyValue('--bg-light');
        document.body.style.color = getComputedStyle(document.documentElement).getPropertyValue('--text-light');
    }
}

// Dados
let materias = JSON.parse(localStorage.getItem('materias')) || [];

// Seleção de matéria
const materiasList = document.getElementById('materias-list');
const questoesContainer = document.getElementById('questoes-container');
const materiasContainer = document.getElementById('materias-container');
const materiaTitle = document.getElementById('materia-title');

function renderMaterias() {
    materiasList.innerHTML = '';
    materias.forEach((m, idx) => {
        let btn = document.createElement('button');
        btn.textContent = m.nome;
        btn.onclick = () => abrirMateria(idx);
        materiasList.appendChild(btn);
    });
}
renderMaterias();

document.getElementById('add-materia-btn').onclick = () => {
    let nome = prompt('Nome da matéria:');
    if (nome) {
        materias.push({ nome, questoes: [] });
        localStorage.setItem('materias', JSON.stringify(materias));
        renderMaterias();
    }
};

function abrirMateria(idx) {
    materiasContainer.classList.add('hidden');
    questoesContainer.classList.remove('hidden');
    materiaTitle.textContent = materias[idx].nome;
    renderQuestoes(idx);
}

// Questões
const questoesList = document.getElementById('questoes-list');
let materiaAtual = 0;

function renderQuestoes(idx) {
    materiaAtual = idx;
    const questoes = materias[idx].questoes;
    questoesList.innerHTML = '';
    questoes.forEach((q, i) => {
        let div = document.createElement('div');
        div.innerHTML = `<strong>Q${i+1}:</strong> ${q.texto} 
        <button onclick="editarQuestao(${i})">Editar</button>
        <button onclick="apagarQuestao(${i})">Apagar</button>`;
        questoesList.appendChild(div);
    });
}

document.getElementById('add-questao-btn').onclick = () => {
    let texto = prompt('Texto da questão:');
    if (!texto) return;
    let grupos = parseInt(prompt('Número de grupos de respostas (1-6):'));
    if (!grupos || grupos <1 || grupos>6) grupos=1;
    let resposta = [];
    for (let i=0;i<grupos;i++){
        let op = prompt(`Opções do grupo ${i+1} separadas por vírgula:`);
        let corr = prompt(`Qual é a opção correta do grupo ${i+1}?`);
        let exp = prompt(`Explicação para a opção correta do grupo ${i+1}:`);
        resposta.push({opcoes: op.split(','), correta: corr, explicacao: exp});
    }
    materias[materiaAtual].questoes.push({texto, resposta});
    localStorage.setItem('materias', JSON.stringify(materias));
    renderQuestoes(materiaAtual);
};

function editarQuestao(i){
    alert('Edição simples ainda pode ser implementada');
}
function apagarQuestao(i){
    if(confirm('Deseja apagar esta questão?')){
        materias[materiaAtual].questoes.splice(i,1);
        localStorage.setItem('materias', JSON.stringify(materias));
        renderQuestoes(materiaAtual);
    }
}

document.getElementById('voltar-materias-btn').onclick = () => {
    questoesContainer.classList.add('hidden');
    materiasContainer.classList.remove('hidden');
}

// Modo Treino / Prova (simplificado)
document.getElementById('modo-treino-btn').onclick = () => { alert('Modo Treino iniciado'); }
document.getElementById('modo-prova-btn').onclick = () => { alert('Modo Prova iniciado'); }
