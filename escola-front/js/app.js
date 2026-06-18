// ===== DADOS MOCKADOS =====
const mockData = {
    documentos: [
        { id: 1, aluno: 'Ana Clara Silva', tipo: 'matricula', data: '2026-06-10', status: 'pendente', obs: '' },
        { id: 2, aluno: 'Lucas Oliveira', tipo: 'historico', data: '2026-06-08', status: 'aprovado', obs: '' },
        { id: 3, aluno: 'Mariana Costa', tipo: 'atestado', data: '2026-06-12', status: 'rejeitado', obs: 'Documento ilegível' },
        { id: 4, aluno: 'Pedro Santos', tipo: 'transferencia', data: '2026-06-05', status: 'pendente', obs: '' },
    ],

    vagas: [
    { id: 1, nome: 'Creche Sol Nascente', nivel: 'creche', bairro: 'centro', vagas: 8, endereco: 'Rua das Flores, 123', telefone: '(11) 3456-7890', lat: -23.5505, lng: -46.6333 },
    { id: 2, nome: 'EMEI Pequeno Príncipe', nivel: 'infantil', bairro: 'norte', vagas: 15, endereco: 'Av. Principal, 456', telefone: '(11) 2345-6789', lat: -23.5100, lng: -46.6200 },
    { id: 3, nome: 'Escola Municipal Monteiro Lobato', nivel: 'fundamental', bairro: 'sul', vagas: 22, endereco: 'Rua dos Estudantes, 789', telefone: '(11) 4567-8901', lat: -23.5900, lng: -46.6500 },
    { id: 4, nome: 'EE Prof. Carlos Drummond', nivel: 'medio', bairro: 'leste', vagas: 30, endereco: 'Av. Brasil, 1000', telefone: '(11) 5678-9012', lat: -23.5400, lng: -46.5800 },
    { id: 5, nome: 'Creche Mundo Feliz', nivel: 'creche', bairro: 'oeste', vagas: 5, endereco: 'Rua Alegria, 55', telefone: '(11) 6789-0123', lat: -23.5600, lng: -46.6900 },
    { id: 6, nome: 'EMEI Arco-Íris', nivel: 'infantil', bairro: 'centro', vagas: 3, endereco: 'Praça da Criança, 10', telefone: '(11) 7890-1234', lat: -23.5480, lng: -46.6380 },
    { id: 7, nome: 'Escola Estadual Machado de Assis', nivel: 'fundamental', bairro: 'norte', vagas: 0, endereco: 'Rua dos Professores, 200', telefone: '(11) 8901-2345', lat: -23.5200, lng: -46.6100 },
    { id: 8, nome: 'Creche Estrelinha', nivel: 'creche', bairro: 'leste', vagas: 12, endereco: 'Rua dos Pequeninos, 88', telefone: '(11) 9012-3456', lat: -23.5350, lng: -46.5700 },
],
    alunos: [
        { id: 1, nome: 'Ana Clara Silva', nota1: 8.5, nota2: 7.0, nota3: 9.0, faltas: 2, aulas: 40, comportamento: 'Bom' },
        { id: 2, nome: 'Lucas Oliveira', nota1: 6.0, nota2: 5.5, nota3: 7.0, faltas: 8, aulas: 40, comportamento: 'Regular' },
        { id: 3, nome: 'Mariana Costa', nota1: 9.5, nota2: 9.0, nota3: 10.0, faltas: 0, aulas: 40, comportamento: 'Excelente' },
        { id: 4, nome: 'Pedro Santos', nota1: 4.0, nota2: 5.0, nota3: 4.5, faltas: 12, aulas: 40, comportamento: 'Atenção' },
        { id: 5, nome: 'Julia Ferreira', nota1: 7.5, nota2: 8.0, nota3: 7.0, faltas: 3, aulas: 40, comportamento: 'Bom' },
    ]
};
// ===== FUNÇÕES DE APOIO =====
function loadUserData() {
    const userData = JSON.parse(localStorage.getItem('eduGestaoUser') || 'null');
    const userNameDisplay = document.getElementById('userNameDisplay');
    const userRoleDisplay = document.getElementById('userRoleDisplay');
    
    if (userNameDisplay && userRoleDisplay) {
        if (userData) {
            userNameDisplay.textContent = userData.name || 'Usuário';
            userRoleDisplay.textContent = userData.role || 'Usuário';
        } else {
            userNameDisplay.textContent = 'Visitante';
            userRoleDisplay.textContent = 'Não logado';
        }
    }
}

function updateDateDisplay() {
    const dateDisplay = document.getElementById('currentDate');
    if (dateDisplay) {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateDisplay.textContent = now.toLocaleDateString('pt-BR', options);
    }
}

function aplicarPermissoes() {
    const userData = JSON.parse(localStorage.getItem('eduGestaoUser'));
    if (!userData) return;

    const tipo = userData.type;
    const temMatricula = userData.temMatricula;

    const allLinks = document.querySelectorAll('.sidebar-nav .nav-item');
    allLinks.forEach(link => link.style.display = '');

    if (tipo === 'professor') {
        esconderLink('documentacao.html');
        esconderLink('vagas.html');
        esconderLink('mapa.html');
    } else if (tipo === 'aluno') {
        if (!temMatricula) {
            esconderLink('index.html');
            esconderLink('boletim.html');
        }
    }
}

function esconderLink(href) {
    const link = document.querySelector(`.sidebar-nav a[href="${href}"]`);
    if (link) link.style.display = 'none';
}

function verificarAcesso() {
    const userData = JSON.parse(localStorage.getItem('eduGestaoUser'));
    if (!userData) return true;

    const tipo = userData.type;
    const temMatricula = userData.temMatricula;
    const currentPage = window.location.pathname.split('/').pop();

    if (currentPage === 'login.html') return true;

    if (tipo === 'professor') {
        const permitidas = ['index.html', 'chat.html', 'boletim.html', ''];
        if (!permitidas.includes(currentPage)) {
            window.location.href = 'index.html';
            return false;
        }
    } else if (tipo === 'aluno') {
        if (!temMatricula) {
            const permitidas = ['documentacao.html', 'vagas.html', 'chat.html', 'mapa.html'];
            if (!permitidas.includes(currentPage)) {
                window.location.href = 'documentacao.html';
                return false;
            }
        }
    }
    return true;
}

// Função initSidebar (também chamada no evento) – mova para cá também:
function initSidebar() {
    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (toggleBtn && sidebar) {
        const saved = localStorage.getItem('sidebarCollapsed');
        if (saved === 'true') {
            sidebar.classList.add('collapsed');
        }
        
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            localStorage.setItem('sidebarCollapsed', sidebar.classList.contains('collapsed'));
        });
    }
}

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
    loadUserData();
    aplicarPermissoes();
    if (!verificarAcesso()) return;

    updateDateDisplay();
    initSidebar();
    
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'index.html' || currentPage === '') {
        initDashboard();
    } else if (currentPage === 'login.html') {
        initLogin();
    } else if (currentPage === 'documentacao.html') {
        initDocumentacao();
    } else if (currentPage === 'vagas.html') {
        initVagas();
    } else if (currentPage === 'chat.html') {
        initChat();
    } else if (currentPage === 'boletim.html') {
        initBoletim();
    } else if (currentPage === 'mapa.html') {
        initMapa();
    }
});

function aplicarPermissoes() {
    const userData = JSON.parse(localStorage.getItem('eduGestaoUser'));
    if (!userData) return; // sem login, exibe sidebar completa

    const tipo = userData.type;
    const temMatricula = userData.temMatricula;

    // Mostrar todos os links primeiro
    const allLinks = document.querySelectorAll('.sidebar-nav .nav-item');
    allLinks.forEach(link => link.style.display = '');

    // Esconder conforme perfil
    if (tipo === 'professor') {
        esconderLink('documentacao.html');
        esconderLink('vagas.html');
        esconderLink('mapa.html');
    } else if (tipo === 'aluno') {
        if (!temMatricula) {
            // Aluno sem matrícula: esconder Dashboard e Boletim
            esconderLink('index.html');
            esconderLink('boletim.html');
        }
    }
}

function esconderLink(href) {
    const link = document.querySelector(`.sidebar-nav a[href="${href}"]`);
    if (link) link.style.display = 'none';
}

function verificarAcesso() {
    const userData = JSON.parse(localStorage.getItem('eduGestaoUser'));
    if (!userData) return true; // sem login, permite tudo (depois podemos exigir login)

    const tipo = userData.type;
    const temMatricula = userData.temMatricula;
    const currentPage = window.location.pathname.split('/').pop();

    if (currentPage === 'login.html') return true;

    if (tipo === 'professor') {
        const permitidas = ['index.html', 'chat.html', 'boletim.html', ''];
        if (!permitidas.includes(currentPage)) {
            window.location.href = 'index.html';
            return false;
        }
    } else if (tipo === 'aluno') {
        if (!temMatricula) {
            const permitidas = ['documentacao.html', 'vagas.html', 'chat.html', 'mapa.html'];
            if (!permitidas.includes(currentPage)) {
                window.location.href = 'documentacao.html';
                return false;
            }
        }
        // Aluno com matrícula: acesso total
    }
    return true;
}

function updateDateDisplay() {
    const dateDisplay = document.getElementById('currentDate');
    if (dateDisplay) {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateDisplay.textContent = now.toLocaleDateString('pt-BR', options);
    }
}

// ===== SIDEBAR TOGGLE =====
function initSidebar() {
    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (toggleBtn && sidebar) {
        const saved = localStorage.getItem('sidebarCollapsed');
        if (saved === 'true') {
            sidebar.classList.add('collapsed');
        }
        
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            localStorage.setItem('sidebarCollapsed', sidebar.classList.contains('collapsed'));
        });
    }
}

// ===== LOGIN =====
function initLogin() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;
    
    // Mostrar/esconder campo de matrícula ao mudar tipo
    const userTypeSelect = document.getElementById('userType');
    const matriculaGroup = document.getElementById('matriculaGroup');
    const temMatriculaCheck = document.getElementById('temMatricula');
    
    if (userTypeSelect && matriculaGroup) {
        userTypeSelect.addEventListener('change', () => {
            if (userTypeSelect.value === 'aluno') {
                matriculaGroup.style.display = 'block';
            } else {
                matriculaGroup.style.display = 'none';
                if (temMatriculaCheck) temMatriculaCheck.checked = false;
            }
        });
    }
    
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userType = userTypeSelect.value;
        const email = document.getElementById('email').value;
        const temMatricula = (userType === 'aluno' && temMatriculaCheck) ? temMatriculaCheck.checked : false;
        
        const roleMap = {
            'professor': 'Professor(a)',
            'aluno': 'Aluno / Responsável'
        };
        
        const userData = {
            name: email.split('@')[0],
            role: roleMap[userType] || 'Usuário',
            type: userType,
            email: email,
            temMatricula: temMatricula,
            loggedAt: new Date().toISOString()
        };
        
        localStorage.setItem('eduGestaoUser', JSON.stringify(userData));
        alert(`✅ Bem-vindo(a), ${userData.name}! Login como ${userData.role} realizado com sucesso.`);
        window.location.href = 'index.html';
    });
}

// ===== DASHBOARD =====
function initDashboard() {
    const totalDocs = document.getElementById('totalDocs');
    const totalVagas = document.getElementById('totalVagas');
    const unreadMessages = document.getElementById('unreadMessages');
    const pendingGrades = document.getElementById('pendingGrades');
    
    if (totalDocs) totalDocs.textContent = mockData.documentos.filter(d => d.status === 'pendente').length;
    if (totalVagas) totalVagas.textContent = mockData.vagas.reduce((sum, v) => sum + v.vagas, 0);
    if (unreadMessages) unreadMessages.textContent = '3';
    if (pendingGrades) pendingGrades.textContent = mockData.alunos.filter(a => !a.nota1 || !a.nota2).length || '0';
}

// ===== DOCUMENTAÇÃO =====
function initDocumentacao() {
    const tableBody = document.getElementById('docTableBody');
    const btnNovoDoc = document.getElementById('btnNovoDoc');
    const modal = document.getElementById('docModal');
    const closeModal = document.getElementById('closeDocModal');
    const docForm = document.getElementById('docForm');
    const filterStatus = document.getElementById('filterStatus');
    const filterTipo = document.getElementById('filterTipo');
    
    function renderDocs(filter = 'todos', tipoFilter = 'todos') {
        if (!tableBody) return;
        let docs = [...mockData.documentos];
        
        if (filter !== 'todos') {
            docs = docs.filter(d => d.status === filter);
        }
        if (tipoFilter !== 'todos') {
            docs = docs.filter(d => d.tipo === tipoFilter);
        }
        
        tableBody.innerHTML = docs.map(doc => `
            <tr>
                <td><strong>${doc.aluno}</strong></td>
                <td>${capitalize(doc.tipo)}</td>
                <td>${formatDate(doc.data)}</td>
                <td><span class="status-badge status-${doc.status}">${capitalize(doc.status)}</span></td>
                <td>
                    <button class="btn-sm btn-approve" onclick="updateDocStatus(${doc.id}, 'aprovado')" title="Aprovar">✓</button>
                    <button class="btn-sm btn-reject" onclick="updateDocStatus(${doc.id}, 'rejeitado')" title="Rejeitar">✗</button>
                    <button class="btn-sm btn-view" onclick="viewDoc(${doc.id})" title="Visualizar">👁</button>
                </td>
            </tr>
        `).join('');
    }
    
    renderDocs();
    
    if (filterStatus) {
        filterStatus.addEventListener('change', () => {
            renderDocs(filterStatus.value, filterTipo ? filterTipo.value : 'todos');
        });
    }
    if (filterTipo) {
        filterTipo.addEventListener('change', () => {
            renderDocs(filterStatus ? filterStatus.value : 'todos', filterTipo.value);
        });
    }
    
    if (btnNovoDoc && modal) {
        btnNovoDoc.addEventListener('click', () => modal.classList.add('active'));
    }
    if (closeModal && modal) {
        closeModal.addEventListener('click', () => modal.classList.remove('active'));
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('active');
        });
    }
    
    if (docForm) {
        docForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const novoDoc = {
                id: mockData.documentos.length + 1,
                aluno: document.getElementById('docAluno').value,
                tipo: document.getElementById('docTipo').value,
                data: new Date().toISOString().split('T')[0],
                status: 'pendente',
                obs: document.getElementById('docObs').value
            };
            mockData.documentos.unshift(novoDoc);
            renderDocs();
            modal.classList.remove('active');
            docForm.reset();
            alert('✅ Documento cadastrado com sucesso!');
        });
    }
}

function updateDocStatus(id, status) {
    const doc = mockData.documentos.find(d => d.id === id);
    if (doc) {
        doc.status = status;
        alert(`Documento ${status === 'aprovado' ? 'aprovado ✓' : 'rejeitado ✗'}!`);
        // Re-renderizar
        location.reload();
    }
}

function viewDoc(id) {
    const doc = mockData.documentos.find(d => d.id === id);
    if (doc) {
        alert(`📄 Documento #${doc.id}\nAluno: ${doc.aluno}\nTipo: ${capitalize(doc.tipo)}\nData: ${formatDate(doc.data)}\nStatus: ${capitalize(doc.status)}\nObs: ${doc.obs || 'Nenhuma'}`);
    }
}

// ===== VAGAS =====
function initVagas() {
    const vagasGrid = document.getElementById('vagasGrid');
    const searchVaga = document.getElementById('searchVaga');
    const filterNivel = document.getElementById('filterNivel');
    const filterBairro = document.getElementById('filterBairro');
    
    function renderVagas(search = '', nivel = 'todos', bairro = 'todos') {
        if (!vagasGrid) return;
        let vagas = [...mockData.vagas];
        
        if (search) {
            vagas = vagas.filter(v => v.nome.toLowerCase().includes(search.toLowerCase()));
        }
        if (nivel !== 'todos') {
            vagas = vagas.filter(v => v.nivel === nivel);
        }
        if (bairro !== 'todos') {
            vagas = vagas.filter(v => v.bairro === bairro);
        }
        
        vagasGrid.innerHTML = vagas.map(vaga => `
            <div class="vaga-card">
                <h3>${vaga.nome}</h3>
                <span class="vaga-nivel">${capitalize(vaga.nivel)}</span>
                <div class="vaga-info">
                    <span>📍 ${vaga.endereco}</span>
                    <span>📞 ${vaga.telefone}</span>
                    <span>🏘️ ${capitalize(vaga.bairro)}</span>
                </div>
                <div class="vaga-vagas">${vaga.vagas} vagas</div>
                <button class="btn-primary" onclick="solicitarVaga(${vaga.id})">📝 Solicitar Vaga</button>
            </div>
        `).join('');
    }
    
    renderVagas();
    
    if (searchVaga) searchVaga.addEventListener('input', () => renderVagas(searchVaga.value, filterNivel.value, filterBairro.value));
    if (filterNivel) filterNivel.addEventListener('change', () => renderVagas(searchVaga ? searchVaga.value : '', filterNivel.value, filterBairro.value));
    if (filterBairro) filterBairro.addEventListener('change', () => renderVagas(searchVaga ? searchVaga.value : '', filterNivel.value, filterBairro.value));
}

function solicitarVaga(id) {
    const vaga = mockData.vagas.find(v => v.id === id);
    if (vaga) {
        alert(`✅ Solicitação enviada!\n\nEscola: ${vaga.nome}\nNível: ${capitalize(vaga.nivel)}\n\nA secretaria entrará em contato em até 48h.`);
    }
}

// ===== CHAT =====
function initChat() {
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const btnSend = document.getElementById('btnSendMessage');
    const suggestionBtns = document.querySelectorAll('.btn-suggestion');
    
    const respostasAutomaticas = {
        'matrícula': 'O prazo para matrícula é até 30/06/2026. Você precisa apresentar: RG, CPF, comprovante de residência e histórico escolar.',
        'declaração': 'Para segunda via de declaração, compareça à secretaria com documento de identidade. Taxa: R$ 5,00.',
        'transferência': 'Para transferência, é necessário: declaração da escola atual, histórico escolar e comprovante de residência no novo endereço.',
        'documentos': 'Documentos necessários: RG/CPF do aluno e responsável, comprovante de residência, carteira de vacinação e 2 fotos 3x4.',
        'padrão': 'Olá! Recebi sua mensagem. Um atendente da secretaria responderá em breve. Para agilizar, poderia informar o nome do aluno? 😊'
    };
    
    function addMessage(text, type) {
        if (!chatMessages) return;
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-message ${type}`;
        const now = new Date();
        const time = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        msgDiv.innerHTML = `${text}<span class="msg-time">${time}</span>`;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    function getAutoResponse(msg) {
        const lower = msg.toLowerCase();
        if (lower.includes('matrícula') || lower.includes('matricula') || lower.includes('prazo')) return respostasAutomaticas['matrícula'];
        if (lower.includes('declaração') || lower.includes('declaracao') || lower.includes('segunda via')) return respostasAutomaticas['declaração'];
        if (lower.includes('transferência') || lower.includes('transferencia') || lower.includes('transferir')) return respostasAutomaticas['transferência'];
        if (lower.includes('documento') || lower.includes('documentação') || lower.includes('preciso')) return respostasAutomaticas['documentos'];
        return respostasAutomaticas['padrão'];
    }
    
    // Mensagens iniciais
    if (chatMessages && chatMessages.children.length === 0) {
        addMessage('👋 Olá! Como posso ajudar? Estou aqui para tirar suas dúvidas sobre documentação, vagas e matrículas.', 'secretaria');
    }
    
    function sendMessage() {
        if (!chatInput) return;
        const text = chatInput.value.trim();
        if (!text) return;
        
        addMessage(text, 'user');
        chatInput.value = '';
        
        // Simular resposta automática
        setTimeout(() => {
            const resposta = getAutoResponse(text);
            addMessage(resposta, 'secretaria');
        }, 800 + Math.random() * 1200);
    }
    
    if (btnSend) btnSend.addEventListener('click', sendMessage);
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }
    
    if (suggestionBtns) {
        suggestionBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                if (chatInput) {
                    chatInput.value = btn.dataset.msg;
                    sendMessage();
                }
            });
        });
    }
}

// ===== BOLETIM =====
function initBoletim() {
    const tableBody = document.getElementById('boletimTableBody');
    const btnSalvar = document.getElementById('btnSalvarBoletim');
    const saveStatus = document.getElementById('saveStatus');
    const compModal = document.getElementById('compModal');
    const closeCompModal = document.getElementById('closeCompModal');
    const compForm = document.getElementById('compForm');
    let alunoComportamentoId = null;
    
    function calcularMedia(n1, n2, n3) {
        const media = (parseFloat(n1) + parseFloat(n2) + parseFloat(n3)) / 3;
        return isNaN(media) ? '-' : media.toFixed(1);
    }
    
    function calcularPresenca(faltas, aulas) {
        const presenca = ((aulas - faltas) / aulas) * 100;
        return presenca.toFixed(1);
    }
    
    function getPresencaClass(presenca) {
        if (presenca >= 90) return 'presenca-boa';
        if (presenca >= 75) return 'presenca-media';
        return 'presenca-baixa';
    }
    
    function renderBoletim() {
        if (!tableBody) return;
        tableBody.innerHTML = mockData.alunos.map((aluno, index) => {
            const media = calcularMedia(aluno.nota1, aluno.nota2, aluno.nota3);
            const presenca = calcularPresenca(aluno.faltas, aluno.aulas);
            return `
                <tr>
                    <td>${index + 1}</td>
                    <td><strong>${aluno.nome}</strong></td>
                    <td><input type="number" step="0.1" min="0" max="10" value="${aluno.nota1}" data-id="${aluno.id}" data-field="nota1"></td>
                    <td><input type="number" step="0.1" min="0" max="10" value="${aluno.nota2}" data-id="${aluno.id}" data-field="nota2"></td>
                    <td><input type="number" step="0.1" min="0" max="10" value="${aluno.nota3}" data-id="${aluno.id}" data-field="nota3"></td>
                    <td class="media-cell">${media}</td>
                    <td><input type="number" min="0" max="${aluno.aulas}" value="${aluno.faltas}" data-id="${aluno.id}" data-field="faltas" style="width:50px;"></td>
                    <td class="${getPresencaClass(parseFloat(presenca))}">${presenca}%</td>
                    <td>
                        <span style="cursor:pointer;" onclick="openComportamento(${aluno.id})" title="Clique para editar">
                            ${getComportamentoEmoji(aluno.comportamento)} ${aluno.comportamento}
                        </span>
                    </td>
                    <td>
                        <button class="btn-sm btn-view" onclick="calcularIndividual(${aluno.id})">🔄</button>
                    </td>
                </tr>
            `;
        }).join('');
    }
    
    renderBoletim();
    
    // Atualizar médias em tempo real
    if (tableBody) {
        tableBody.addEventListener('input', (e) => {
            if (e.target.tagName === 'INPUT') {
                const id = parseInt(e.target.dataset.id);
                const field = e.target.dataset.field;
                const aluno = mockData.alunos.find(a => a.id === id);
                if (aluno) {
                    aluno[field] = field === 'faltas' ? parseInt(e.target.value) || 0 : parseFloat(e.target.value) || 0;
                }
                renderBoletim();
            }
        });
    }
    
    if (btnSalvar) {
        btnSalvar.addEventListener('click', () => {
            if (saveStatus) {
                saveStatus.textContent = '✅ Salvo com sucesso!';
                saveStatus.className = 'save-status success';
                setTimeout(() => { saveStatus.textContent = ''; }, 3000);
            }
            alert('💾 Notas e presenças salvas com sucesso!');
        });
    }
    
    // Modal de comportamento
    window.openComportamento = function(id) {
        alunoComportamentoId = id;
        if (compModal) compModal.classList.add('active');
        const aluno = mockData.alunos.find(a => a.id === id);
        if (aluno && document.getElementById('compObs')) {
            document.getElementById('compObs').value = aluno.comportamento !== 'Bom' && aluno.comportamento !== 'Excelente' && aluno.comportamento !== 'Regular' && aluno.comportamento !== 'Atenção' ? aluno.comportamento : '';
            document.getElementById('compAlunoId').value = id;
        }
    };
    
    if (closeCompModal && compModal) {
        closeCompModal.addEventListener('click', () => compModal.classList.remove('active'));
        compModal.addEventListener('click', (e) => {
            if (e.target === compModal) compModal.classList.remove('active');
        });
    }
    
    if (compForm) {
        compForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const classificacao = document.getElementById('compClassificacao').value;
            const obs = document.getElementById('compObs').value;
            const aluno = mockData.alunos.find(a => a.id === alunoComportamentoId);
            if (aluno) {
                aluno.comportamento = obs ? `${classificacao} - ${obs}` : classificacao;
            }
            renderBoletim();
            compModal.classList.remove('active');
            alert('✅ Comportamento registrado!');
        });
    }
    
    window.calcularIndividual = function(id) {
        const aluno = mockData.alunos.find(a => a.id === id);
        if (aluno) {
            const media = calcularMedia(aluno.nota1, aluno.nota2, aluno.nota3);
            alert(`📊 ${aluno.nome}\nMédia: ${media}\nPresença: ${calcularPresenca(aluno.faltas, aluno.aulas)}%\nComportamento: ${aluno.comportamento}`);
        }
    };
}

function getComportamentoEmoji(comp) {
    if (comp.includes('Excelente')) return '🌟';
    if (comp.includes('Bom')) return '👍';
    if (comp.includes('Regular')) return '👌';
    if (comp.includes('Atenção')) return '⚠️';
    return '📝';
}

// ===== UTILITÁRIOS =====
function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatDate(dateStr) {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
}

// ===== MAPA =====
let mapa = null;
let marcadorUsuario = null;
let circuloRaio = null;
let localizacaoUsuario = null;
const RAIO_KM = 3; // raio de busca em km

function initMapa() {
    const mapDiv = document.getElementById('map');
    const overlay = document.getElementById('mapaOverlay');
    const btnAtivar = document.getElementById('btnAtivarLocalizacao');
    const btnManual = document.getElementById('btnLocalizacaoManual');
    const btnMinhaLoc = document.getElementById('btnMinhaLocalizacao');
    const locationStatus = document.getElementById('locationStatus');

    if (!mapDiv) return;

    // Inicializar mapa com visão padrão (São Paulo)
    mapa = L.map('map').setView([-23.5505, -46.6333], 13);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
    }).addTo(mapa);

    // Tentar obter localização
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                localizacaoUsuario = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                centralizarMapa(localizacaoUsuario);
                adicionarMarcadorUsuario(localizacaoUsuario);
                adicionarRaio(localizacaoUsuario);
                carregarEscolasProximas(localizacaoUsuario);
                atualizarStatus('✅ Localização obtida');
                if (overlay) overlay.style.display = 'none';
            },
            (error) => {
                console.warn('Geolocalização negada ou indisponível:', error.message);
                if (overlay) overlay.style.display = 'flex';
                atualizarStatus('⚠️ Localização não disponível');
                // Usar localização padrão
                localizacaoUsuario = { lat: -23.5505, lng: -46.6333 };
                adicionarMarcadorUsuario(localizacaoUsuario);
                adicionarRaio(localizacaoUsuario);
                carregarEscolasProximas(localizacaoUsuario);
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
        );
    } else {
        if (overlay) overlay.style.display = 'flex';
        atualizarStatus('⚠️ Navegador não suporta geolocalização');
        localizacaoUsuario = { lat: -23.5505, lng: -46.6333 };
        adicionarMarcadorUsuario(localizacaoUsuario);
        adicionarRaio(localizacaoUsuario);
        carregarEscolasProximas(localizacaoUsuario);
    }

    // Botões
    if (btnAtivar) {
        btnAtivar.addEventListener('click', () => {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (pos) => {
                        localizacaoUsuario = { lat: pos.coords.latitude, lng: pos.coords.longitude };
                        centralizarMapa(localizacaoUsuario);
                        adicionarMarcadorUsuario(localizacaoUsuario);
                        adicionarRaio(localizacaoUsuario);
                        carregarEscolasProximas(localizacaoUsuario);
                        if (overlay) overlay.style.display = 'none';
                        atualizarStatus('✅ Localização obtida');
                    },
                    (err) => alert('Não foi possível obter a localização. Verifique as permissões.')
                );
            }
        });
    }

    if (btnManual) {
        btnManual.addEventListener('click', () => {
            localizacaoUsuario = { lat: -23.5505, lng: -46.6333 };
            centralizarMapa(localizacaoUsuario);
            adicionarMarcadorUsuario(localizacaoUsuario);
            adicionarRaio(localizacaoUsuario);
            carregarEscolasProximas(localizacaoUsuario);
            if (overlay) overlay.style.display = 'none';
            atualizarStatus('📍 Localização padrão (São Paulo)');
        });
    }

    if (btnMinhaLoc) {
        btnMinhaLoc.addEventListener('click', () => {
            if (localizacaoUsuario) {
                centralizarMapa(localizacaoUsuario);
                if (marcadorUsuario) marcadorUsuario.openPopup();
            } else {
                alert('Localização ainda não disponível.');
            }
        });
    }
}

function centralizarMapa(latlng) {
    if (mapa) {
        mapa.setView([latlng.lat, latlng.lng], 14);
    }
}

function adicionarMarcadorUsuario(latlng) {
    if (marcadorUsuario) {
        mapa.removeLayer(marcadorUsuario);
    }
    marcadorUsuario = L.marker([latlng.lat, latlng.lng], {
        icon: L.divIcon({
            className: 'custom-marker',
            html: '<div style="background: #2563eb; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 0 4px rgba(37,99,235,0.3);"></div>',
            iconSize: [16, 16],
            iconAnchor: [8, 8],
        })
    }).addTo(mapa);
    marcadorUsuario.bindPopup('<strong>📍 Você está aqui</strong>').openPopup();
}

function adicionarRaio(centro) {
    if (circuloRaio) {
        mapa.removeLayer(circuloRaio);
    }
    circuloRaio = L.circle([centro.lat, centro.lng], {
        radius: RAIO_KM * 1000,
        color: '#2563eb',
        fillColor: '#2563eb',
        fillOpacity: 0.08,
        weight: 1.5,
        dashArray: '5, 5'
    }).addTo(mapa);
}

function calcularDistancia(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function carregarEscolasProximas(latlngUsuario) {
    const escolasLista = document.getElementById('mapaEscolasLista');
    
    // Limpar marcadores antigos (exceto o do usuário)
    mapa.eachLayer((layer) => {
        if (layer instanceof L.Marker && layer !== marcadorUsuario) {
            mapa.removeLayer(layer);
        }
    });

    // Calcular distâncias e ordenar
    const escolasComDistancia = mockData.vagas.map(escola => ({
        ...escola,
        distancia: calcularDistancia(latlngUsuario.lat, latlngUsuario.lng, escola.lat, escola.lng)
    })).sort((a, b) => a.distancia - b.distancia);

    // Adicionar marcadores de escolas
    escolasComDistancia.forEach(escola => {
        const cor = escola.vagas > 0 ? '#16a34a' : '#dc2626';
        const icone = L.divIcon({
            className: 'escola-marker',
            html: `<div style="background: ${cor}; width: 24px; height: 24px; border-radius: 6px; border: 2px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white; font-size: 12px;">🏫</div>`,
            iconSize: [24, 24],
            iconAnchor: [12, 12],
        });

        const marcador = L.marker([escola.lat, escola.lng], { icon: icone }).addTo(mapa);
        marcador.bindPopup(`
            <strong>${escola.nome}</strong>
            ${capitalize(escola.nivel)}<br>
            📍 ${escola.endereco}<br>
            📞 ${escola.telefone}<br>
            🧒 Vagas: <strong>${escola.vagas}</strong><br>
            📏 Distância: <strong>${escola.distancia.toFixed(1)} km</strong>
        `);
    });

    // Renderizar lista lateral
    if (escolasLista) {
        escolasLista.innerHTML = escolasComDistancia.map(escola => `
            <div class="escola-item-mapa ${escola.vagas === 0 ? 'sem-vagas' : ''}" onclick="centralizarEscola(${escola.lat}, ${escola.lng})">
                <strong>${escola.nome}</strong>
                <span class="distancia">📏 ${escola.distancia.toFixed(1)} km</span>
                <span class="vagas-badge">${escola.vagas > 0 ? escola.vagas + ' vagas' : 'Sem vagas'}</span>
                <small>${capitalize(escola.nivel)} • ${escola.endereco}</small>
            </div>
        `).join('');
    }
}

function centralizarEscola(lat, lng) {
    if (mapa) {
        mapa.setView([lat, lng], 15);
        mapa.eachLayer((layer) => {
            if (layer instanceof L.Marker && layer.getLatLng().lat === lat && layer.getLatLng().lng === lng) {
                layer.openPopup();
            }
        });
    }
}

function atualizarStatus(texto) {
    const status = document.getElementById('locationStatus');
    if (status) status.textContent = texto;
}