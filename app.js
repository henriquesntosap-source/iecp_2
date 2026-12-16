const data = window.IECPData;

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (v = '') => String(v).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const color = { Energia:'Energy', Conhecimento:'Knowledge', Sangue:'Blood', Morte:'Death', Medo:'Fear' };
const demoMissions = [
  {id:'demo-1',name:'Ecos do Silêncio',date:'29 NOV · 19:30',nex:35,element:'Knowledge',type:'Conhecimento',description:'Investigue desaparecimentos e transmissões de rádio anômalas no centro antigo.',status:'EM ANDAMENTO'},
  {id:'demo-2',name:'Relíquias de Pedra Fria',date:'05 DEZ · 20:00',nex:50,element:'Death',type:'Morte',description:'Recupere um artefato encontrado sob as ruínas de uma igreja colonial.',status:'AGENDADA'},
  {id:'demo-3',name:'O Coração da Tempestade',date:'12 DEZ · 18:00',nex:65,element:'Energy',type:'Energia',description:'Contenha uma anomalia elétrica que afeta a rede da cidade.',status:'AGENDADA'}
];
const demoAgents = [
  {id:'andre',name:'André Siqueira',initial:'A',role:'Especialista · IECP-0427',nex:'45%',vida:'38/42',esforco:'26/30',sanidade:'31/36',inventory:'Revólver, lanterna UV, rádio criptografado',notes:'Especialista em investigação de campo.'},
  {id:'joana',name:'Joana Nunes',initial:'J',role:'Ocultista · IECP-0513',nex:'50%',vida:'32/32',esforco:'38/40',sanidade:'28/34',inventory:'Livro ritualístico, amuleto, kit médico',notes:'Rituais conhecidos e anotações de campo.'},
  {id:'miguel',name:'Miguel Azevedo',initial:'M',role:'Combatente · IECP-0388',nex:'35%',vida:'41/45',esforco:'18/24',sanidade:'24/30',inventory:'Escopeta, colete reforçado, algemas',notes:'Treinado em contenção física e abertura tática.'},
  {id:'livia',name:'Lívia Ramos',initial:'L',role:'Médica · IECP-0601',nex:'25%',vida:'25/28',esforco:'22/26',sanidade:'29/32',inventory:'Maleta médica, sedativos, câmera',notes:'Perita em medicina legal e suporte de emergência.'}
];
const initialCouncil = [
  {id:'energia',name:'Identidade indefinida',title:'Conselheiro de Energia',element:'Energia',symbol:'ϟ',description:'Instabilidade, eletricidade e distorção. Registro sujeito à autorização da Diretoria.',status:'EM OBSERVAÇÃO'},
  {id:'conhecimento',name:'Atlas',title:'Conselheiro de Conhecimento',element:'Conhecimento',symbol:'◉',description:'Símbolos, documentos e registros de padrões ainda não catalogados.',status:'ATIVO'},
  {id:'sangue',name:'Identidade indefinida',title:'Conselheiro de Sangue',element:'Sangue',symbol:'◈',description:'Manifestações orgânicas e pulsação anômala. Dados biográficos não confirmados.',status:'RESTRITO'},
  {id:'morte',name:'Zylpha',title:'Conselheira de Morte',element:'Morte',symbol:'◌',description:'Tempo, entropia, silêncio e decadência. Referências em investigação.',status:'ATIVO'}
];
const pages = {central:'CENTRAL OPERACIONAL',missoes:'QUADRO DE MISSÕES',mesas:'MESAS & SESSÕES',agentes:'REGISTRO DE AGENTES',trilhas:'RECOMENDADOR DE TRILHAS',investigacao:'DEPARTAMENTO DE INVESTIGAÇÃO',arquivo:'ARQUIVO PARANORMAL',arsenal:'ARSENAL INSTITUCIONAL',comunicacoes:'COMUNICAÇÕES SEGURAS',documentacao:'DOCUMENTAÇÃO',monitoramento:'CENTRAL DE MONITORAMENTO',laboratorio:'LABORATÓRIO',saude:'SAÚDE OPERACIONAL',diretoria:'DIRETORIA',seguranca:'SEGURANÇA DA INFORMAÇÃO',proibido:'ARQUIVO PROIBIDO'};
const departments = {
  investigacao:{table:'evidence',code:'DEPARTAMENTO 04',title:'Mural de investigação',description:'Pistas, evidências e hipóteses vinculadas às operações em curso.',action:'REGISTRAR EVIDÊNCIA',noun:'Evidência',cards:[['EVIDÊNCIAS','ATIVAS','Fotografias, áudios e objetos'],['TEORIAS','SEPARADAS','Conclusões da mestra à parte'],['LINHAS DO TEMPO','ATIVAS','Cronologias de incidentes']]},
  arquivo:{table:'paranormal_entities',code:'DEPARTAMENTO 05',title:'Arquivo paranormal',description:'Enciclopédia de fenômenos e entidades liberados para consulta.',action:'CATALOGAR REGISTRO',noun:'Registro paranormal',cards:[['DESCOBERTA','PROGRESSIVA','Dados liberados por percentual'],['ENTIDADES','CONTROLADAS','Classificação e ameaça'],['ORIGEM','DISTINTA','Oficial, adaptação ou original']]},
  arsenal:{table:'inventory',code:'DEPARTAMENTO 06',title:'Arsenal institucional',description:'Rastreie empréstimos, responsáveis e condições dos equipamentos.',action:'REGISTRAR EQUIPAMENTO',noun:'Equipamento',cards:[['ITENS EM CAMPO','—','Atribuídos às equipes'],['EMPRÉSTIMOS','CONTROLADOS','Devoluções auditáveis'],['ESTOQUE','SEGURO','Itens por classificação']]},
  comunicacoes:{table:'messages',code:'DEPARTAMENTO 07',title:'Comunicações seguras',description:'Comunicados oficiais e mensagens da equipe em um canal institucional.',action:'NOVA MENSAGEM',noun:'Mensagem',cards:[['CANAIS','SEGMENTADOS','Geral, equipe e privado'],['NOTIFICAÇÕES','EM TEMPO REAL','Quando o Supabase estiver ativo'],['TRANSMISSÃO','SEGURA','Protegida por RLS']]},
  documentacao:{table:'documents',code:'DEPARTAMENTO 08',title:'Biblioteca institucional',description:'Relatórios, memorandos e registros com classificação de acesso.',action:'ADICIONAR DOCUMENTO',noun:'Documento',cards:[['CLASSIFICAÇÃO','RLS','Público a ultrassecreto'],['ARQUIVOS','PRIVADOS','Storage protegido'],['ACESSO','INDIVIDUAL','Por usuário ou equipe']]},
  monitoramento:{table:'alerts',code:'DEPARTAMENTO 09',title:'Monitoramento de ocorrências',description:'Alertas, integridade, instalações e atividades suspeitas.',action:'REGISTRAR INCIDENTE',noun:'Incidente',cards:[['INTEGRIDADE','96%','Indicador narrativo'],['ALERTAS','ATIVOS','Requerem revisão'],['CÂMERAS','FICTÍCIAS','Ferramenta de cena']]},
  laboratorio:{table:'experiments',code:'DEPARTAMENTO 10',title:'Laboratório de pesquisa',description:'Experimentos, amostras e relações entre estudos e operações.',action:'REGISTRAR EXPERIMENTO',noun:'Experimento',cards:[['EXPERIMENTOS','ATIVOS','Sob supervisão'],['AMOSTRAS','CATALOGADAS','Com origem registrada'],['RESULTADOS','PENDENTES','Aguardam validação']]},
  saude:{table:'medical_records',code:'DEPARTAMENTO 11',title:'Saúde operacional',description:'Ferimentos, recuperação e exposição paranormal sob sigilo.',action:'REGISTRAR ATENDIMENTO',noun:'Atendimento',cards:[['PRIVACIDADE','ATIVA','Acesso próprio ou da mestra'],['RECUPERAÇÃO','ACOMPANHADA','Sem progressão automática'],['EXPOSIÇÃO','REGISTRADA','Histórico de atendimento']]},
  diretoria:{table:'campaign_directives',code:'ACESSO DA MESTRA',title:'Diretoria da campanha',description:'Controles institucionais, permissões e eventos narrativos reversíveis.',action:'CRIAR DIRETRIZ',noun:'Diretriz',cards:[['USUÁRIOS','GERENCIADOS','Papéis definidos no banco'],['ANOMALIAS','REVERSÍVEIS','Não alteram dados'],['AUDITORIA','ATIVA','Ações sensíveis registradas']]},
  seguranca:{table:'audit_logs',code:'DEPARTAMENTO 13',title:'Segurança da informação',description:'Sessões, auditoria e tentativas de acesso negado.',action:'ATUALIZAR AUDITORIA',noun:'Ocorrência de segurança',cards:[['RLS','ATIVO','Execute as migrations'],['SESSÕES','CONTROLADAS','Auth do Supabase'],['REGISTROS','IMUTÁVEIS','Consulta exclusiva da mestra']]},
  proibido:{table:'documents',code:'ACESSO ULTRASSECRETO',title:'Arquivo proibido',description:'Registros liberados apenas pela mestra conforme a narrativa.',action:'ARQUIVAR REGISTRO',noun:'Registro ultrassecreto',cards:[['REGISTROS','BLOQUEADOS','Permissão no banco'],['CORRUPÇÃO','NARRATIVA','Somente efeito visual'],['DESBLOQUEIO','CONTROLADO','Pela Diretoria']]}
};
let missions = [...demoMissions], agents = [...demoAgents], council = [...initialCouncil], profile = null, activeDepartment = null, authMode = 'signin';
let stats = {vida:38,esforco:26,sanidade:31}, initiative = [{name:'André Siqueira',value:18,condition:'ATIVO',player:true},{name:'Entidade espectral',value:15,condition:'HOSTIL'},{name:'Joana Nunes',value:13,condition:'ATIVO',player:true},{name:'Cultista',value:8,condition:'HOSTIL'}];
const maxStats={vida:42,esforco:30,sanidade:36}, statNames={vida:'VIDA',esforco:'PONTOS DE ESFORÇO',sanidade:'SANIDADE'}, records=Object.fromEntries(Object.keys(departments).map(k=>[k,[]]));
const isMaster = () => !data.configured || profile?.role === 'mestra';
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('show');setTimeout(() => $('#toast').classList.remove('show'),3000)}
function formatDate(date){return new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}).format(new Date(date)).replace('.','').toUpperCase()}
function mapMission(m){const type=(m.element||'energia').replace(/^./,c=>c.toUpperCase());return {id:m.id,name:m.name,date:m.starts_at?formatDate(m.starts_at):'SEM DATA',nex:m.nex_required,element:color[type]||'Energy',type,description:m.description,status:(m.status||'preparacao').replace('_',' ').toUpperCase()}}
function renderMissions(){ $('#missionList').innerHTML=missions.slice(0,3).map(m=>`<div class="mission-row"><span class="element-dot ${esc(m.element)}"></span><div class="mission-info"><h3>${esc(m.name)}</h3><p>${esc(m.date)} · NEX ${esc(m.nex)}% · ${esc(m.type).toUpperCase()}</p></div><div class="mission-meta"><span>${esc(m.status)}</span><b class="tag">NEX ${esc(m.nex)}%</b></div></div>`).join(''); $('#missionBoard').innerHTML=missions.map(m=>`<article class="mission-card ${esc(m.element)}"><div class="card-top"><span>${esc(m.status)}</span><span>${esc(m.type).toUpperCase()}</span></div><h3>${esc(m.name)}</h3><p>${esc(m.description)}</p><footer><span>${esc(m.date)}</span><span>NEX ${esc(m.nex)}%</span></footer></article>`).join(''); $('#missionCount').textContent=String(missions.length).padStart(2,'0');$('#activeKpi').textContent=String(missions.filter(m=>!['CONCLUÍDA','FRACASSADA'].includes(m.status)).length).padStart(2,'0') }
function renderCouncil(){ $('#councilGrid').innerHTML=council.map(m=>`<article class="council-card ${esc(color[m.element]||'Energy')}"><header class="council-card-head"><div class="council-symbol">${esc(m.symbol||'◈')}</div><div><p>${esc(m.title)}</p><h3>${esc(m.name)}</h3></div></header><div class="council-card-status"><span class="tag">${esc(m.status||'ATIVO')}</span></div><p class="council-description">${esc(m.description||'Registro sem descrição.')}</p><footer class="council-actions">${isMaster()?`<button class="text-button edit-council" data-counselor="${esc(m.id)}">EDITAR REGISTRO →</button>`:''}</footer></article>`).join('') }
function renderStats(){ $('#statControls').innerHTML=Object.keys(stats).map(k=>`<div class="stat"><span class="stat-name">${statNames[k]}</span><strong>${stats[k]}</strong><button data-stat="${k}" data-change="-1" ${isMaster()?'':'disabled'}>−</button><button data-stat="${k}" data-change="1" ${isMaster()?'':'disabled'}>+</button><span class="max"> / ${maxStats[k]}</span></div>`).join('') }
function renderRoster(){ $('#playerRoster').innerHTML=agents.map(a=>`<article class="player-card"><header><div class="agent-avatar">${esc(a.initial)}</div><span class="tag">NEX ${esc(a.nex)}</span></header><h3>${esc(a.name)}</h3><p>${esc(a.role)}</p><div class="sheet-values"><span>PV <b>${esc(a.vida)}</b></span><span>PE <b>${esc(a.esforco)}</b></span><span>SAN <b>${esc(a.sanidade)}</b></span></div><button class="outline-button view-sheet" data-agent="${esc(a.id)}">VER FICHA →</button></article>`).join('') }
function renderCombat(){ $('#combatTracker').innerHTML=initiative.map((p,i)=>`<div class="combat-row ${i===0?'active':''}"><span class="turn">${i===0?'▶':'0'+(i+1)}</span><div><strong>${esc(p.name)}</strong><small>${p.player?'AGENTE IECP':'AMEAÇA DETECTADA'}</small></div><b>INI. ${p.value}</b><span class="condition">${esc(p.condition)}</span></div>`).join('') }
function renderDepartments(){Object.entries(departments).forEach(([id,d])=>{const list=records[id]||[], view=$('#'+id);const anomaly=id==='diretoria'?`<section class="panel anomaly-panel"><div class="panel-header"><div><p class="section-label">FERRAMENTA NARRATIVA</p><h2>Controle de anomalias</h2></div><small>EFEITOS REVERSÍVEIS</small></div><p>Os efeitos abaixo não alteram nenhum dado da campanha.</p><div class="anomaly-actions"><button data-anomaly="interferencia">INTERFERÊNCIA</button><button data-anomaly="violacao">VIOLAÇÃO</button><button data-anomaly="contaminacao">CONTAMINAÇÃO</button><button data-anomaly="protocolo-vermelho">PROTOCOLO VERMELHO</button><button data-anomaly="manifestacao">MANIFESTAÇÃO</button><button data-anomaly="clear">ENCERRAR EVENTO</button></div></section>`:'';view.innerHTML=`<div class="hero-row compact"><div><p class="eyebrow">${d.code}</p><h1>${esc(d.title)}</h1><p class="lead">${esc(d.description)}</p></div>${isMaster()?`<button class="primary-button module-action" data-department="${id}"><span>+</span> ${d.action}</button>`:''}</div><div class="module-kpis">${d.cards.map((c,i)=>`<article class="module-kpi element-${i}"><span>${c[0]}</span><strong>${c[1]}</strong><small>${c[2]}</small></article>`).join('')}</div>${anomaly}<section class="panel records-panel"><div class="panel-header"><div><p class="section-label">REGISTROS RECENTES</p><h2>${d.noun}s cadastrados</h2></div><span class="record-count">${list.length} REGISTROS</span></div><div class="record-list">${list.slice(0,8).map(r=>`<article><i>◇</i><div><strong>${esc(r.title)}</strong><p>${esc(r.description)}</p></div><span>${esc(r.time)}</span></article>`).join('')||'<div class="record-empty">Nenhum registro carregado. Em produção, os dados são consultados com as permissões do Supabase.</div>'}</div></section>`})}
function applyRole(){$$('.master-only').forEach(e=>e.hidden=!isMaster());$('.master-badge')?.toggleAttribute('hidden',!isMaster())}
function openSheet(id){const a=agents.find(x=>x.id===id)||agents[0];$('#sheetName').textContent=a.name;$('#sheetContent').innerHTML=`<div class="sheet-identity"><div class="agent-avatar">${esc(a.initial)}</div><div><strong>${esc(a.role)}</strong><p>NEX ${esc(a.nex)} · Registro IECP</p></div></div><div class="sheet-stats"><div><span>VIDA</span><b>${esc(a.vida)}</b></div><div><span>ESFORÇO</span><b>${esc(a.esforco)}</b></div><div><span>SANIDADE</span><b>${esc(a.sanidade)}</b></div></div><div class="sheet-info"><strong>INVENTÁRIO</strong><p>${esc(a.inventory)}</p></div><div class="sheet-info"><strong>ANOTAÇÕES DE CAMPO</strong><p>${esc(a.notes)}</p></div>`;$('#sheetModal').showModal()}
function showView(id){$$('.view').forEach(v=>v.classList.toggle('active',v.id===id));$$('.nav-item').forEach(v=>v.classList.toggle('active',v.dataset.view===id));$('#pageTitle').textContent=pages[id];$('.sidebar').classList.remove('open')}
function openModule(id,counselorId=''){activeDepartment=id;const d=id==='counselors'?{code:'CONSELHO',action:'EDITAR CONSELHEIRO',noun:'Conselheiro'}:departments[id];$('#moduleModalLabel').textContent=d.code;$('#moduleModalTitle').textContent=counselorId?'Editar conselheiro':d.action.toLowerCase().replace(/^./,c=>c.toUpperCase());$('#moduleForm').dataset.counselor=counselorId;const member=council.find(x=>x.id===counselorId);$('#moduleEntryTitle').value=member?.name||'';$('#moduleEntryDescription').value=member?.description||'';$('#moduleModal').showModal()}
function terminal(message,type=''){const p=document.createElement('p');p.className=type;p.innerHTML=message;$('#terminalOutput').append(p);$('#terminalOutput').scrollTop=$('#terminalOutput').scrollHeight}
function runTerminal(raw){const command=raw.trim().toUpperCase();if(!command)return;terminal(`<b>IECP@NÓ:~$</b> ${esc(command)}`,'command');const route={AGENTS:'agentes',OPERATIONS:'missoes',ARCHIVE:'arquivo',SESSIONS:'mesas',MARIA:'central',COUNCIL:'central',ANOMALY:'diretoria'};if(command==='HELP')terminal('HELP · STATUS · AGENTS · OPERATIONS · ARCHIVE · CLASSIFIED · ANOMALY · MARIA · COUNCIL · SESSIONS · EXIT');else if(command==='STATUS')terminal(`NÓ ${data.configured?'SUPABASE CONFIGURADO':'DEMONSTRAÇÃO LOCAL'} · ${missions.length} operações indexadas · autenticação ${profile?'ATIVA':'PENDENTE'}`);else if(command==='EXIT')terminal('Sessão de terminal encerrada. A navegação institucional permanece ativa.');else if(command==='CLASSIFIED'){if(isMaster()){showView('proibido');terminal('Autorização aceita. Arquivo proibido aberto.')}else terminal('ACESSO NEGADO · nível de autorização insuficiente.','danger-text')}else if(route[command]){showView(route[command]);terminal(`Redirecionando para ${esc(pages[route[command]])}.`)}else terminal('COMANDO DESCONHECIDO. Use HELP para consultar a lista.')}
function calculateRisk(){const threat=Math.min(5,Math.max(1,Number($('#riskThreat')?.value||3))),agentsCount=Math.max(1,Number($('#riskAgents')?.value||4)),nex=Math.max(0,Math.min(99,Number($('#riskNex')?.value||35))),unknown=$('#riskUnknown')?.checked?12:0,score=Math.round(Math.min(100,18+threat*12+unknown+Math.max(0,4-agentsCount)*5+Math.max(0,45-nex)*.45)),label=score>=75?'RISCO CRÍTICO':score>=50?'RISCO MÉDIO':'RISCO CONTROLADO';$('#riskScore').textContent=score+'%';$('#riskLabel').textContent=label;$('#riskText').textContent=`Regra configurável: ameaça ${threat}/5, equipe com ${agentsCount} agente(s), NEX médio ${nex}%${unknown?' e variáveis desconhecidas':''}. Recomenda-se ${score>=75?'autorização da Diretoria e contingência.':'revisar objetivos e protocolos antes do deslocamento.'}`;$('.risk-ring.large').style.background=`radial-gradient(closest-side,#14181D 77%,transparent 79%),conic-gradient(#936BED ${score}%,#302c38 0)`;return {score,label}}
async function loadRemote(){if(!data.configured)return;try{const session=await data.session();if(!session){applyRole();return}const profiles=await data.list('profiles',{select:'id,display_name,role,avatar_url'});profile=profiles.data?.find(p=>p.id===session.user.id)||null;if(profile){$('#profileButton strong').textContent=profile.display_name;$('#profileButton small').textContent=profile.role.toUpperCase()}const [ms,as,cs]=await Promise.all([data.list('missions',{order:'starts_at'}),data.list('agents',{order:'name',ascending:true}),data.list('counselors',{order:'element',ascending:true})]);if(!ms.error&&ms.data?.length)missions=ms.data.map(mapMission);if(!as.error&&as.data?.length)agents=as.data.map(a=>({id:a.id,name:a.name,initial:a.name[0],role:`${a.class||'Agente'} · ${a.code}`,nex:`${a.nex}%`,vida:'—',esforco:'—',sanidade:'—',inventory:'Consultar inventário autorizado.',notes:a.description||'Sem notas públicas.'}));if(!cs.error&&cs.data?.length)council=cs.data;applyRole();renderMissions();renderCouncil();renderRoster();renderStats();renderDepartments();['missions','counselors','alerts','messages'].forEach(t=>data.subscribe(t,()=>{toast('Atualização recebida do núcleo em tempo real.');loadRemote()}))}catch(e){console.error(e);toast('Não foi possível consultar o núcleo remoto. O modo demonstração continua disponível.')}}
async function saveMission(e){e.preventDefault();if(!isMaster())return toast('Apenas a mestra pode criar operações.');const type=$('#mPriority').value,startsAt=`${$('#mDate').value}T${$('#mTime').value}:00`,m={name:$('#mName').value.trim(),date:formatDate(startsAt),nex:Number($('#mNex').value),element:color[type],type,description:$('#mDescription').value.trim(),status:'AGENDADA'};if(data.configured){const r=await data.insert('missions',{code:`OP-${Date.now().toString().slice(-6)}`,name:m.name,description:m.description,element:type.toLowerCase(),nex_required:m.nex,starts_at:startsAt,status:'agendada',published:true,created_by:profile?.id});if(r?.error)return toast(`Não foi possível registrar: ${r.error.message}`);m.id=r.data.id}else m.id='demo-'+Date.now();missions.unshift(m);renderMissions();$('#missionModal').close();e.target.reset();toast('Missão registrada e disponibilizada para análise da M.A.R.I.A.')}
async function saveModule(e){e.preventDefault();const title=$('#moduleEntryTitle').value.trim(),description=$('#moduleEntryDescription').value.trim(),counselorId=$('#moduleForm').dataset.counselor;if(counselorId){const m=council.find(x=>x.id===counselorId);m.name=title;m.description=description;if(data.configured&&!String(counselorId).startsWith('demo')){const r=await data.update('counselors',{name:title,description},{id:counselorId});if(r?.error)return toast(r.error.message)}renderCouncil();$('#moduleModal').close();return toast('Registro do conselheiro atualizado.')}const d=departments[activeDepartment];if(!d)return;const payload={evidence:{title,description,evidence_type:'registro',created_by:profile?.id},paranormal_entities:{name:title,report:description,classification:'original',clearance:'restrito'},inventory:{name:title,description,category:'equipamento',quantity:1,clearance:'restrito'},documents:{title,description,document_type:'relatorio',clearance:activeDepartment==='proibido'?'ultrassecreto':'restrito',created_by:profile?.id},alerts:{title,body:description,severity:'atencao',created_by:profile?.id},experiments:{title,sample_description:description,status:'planejado',researcher_id:profile?.id},campaign_directives:{title,body:description,created_by:profile?.id},messages:{subject:title,body:description,sender_id:profile?.id,recipient_id:profile?.id}};if(data.configured){if(activeDepartment==='saude')return toast('Selecione um agente no registro médico remoto para preservar a privacidade.');if(activeDepartment==='seguranca')return toast('A auditoria é imutável e só pode ser gerada pelo banco.');const r=await data.insert(d.table,payload[d.table]);if(r?.error)return toast(`Não foi possível salvar: ${r.error.message}`)}records[activeDepartment].unshift({title,description,time:new Date().toLocaleString('pt-BR')});renderDepartments();$('#moduleModal').close();e.target.reset();toast(data.configured?'Registro salvo no núcleo remoto.':'Registro mantido somente nesta demonstração.')}
async function auth(e){e.preventDefault();if(!data.configured)return toast('Configure config.js com as chaves públicas do Supabase antes de autenticar.');const email=$('#authEmail').value.trim(),password=$('#authPassword').value,r=authMode==='signup'?await data.signUp(email,password):await data.signIn(email,password);if(r?.error)return toast(r.error.message);$('#authModal').close();toast(authMode==='signup'?'Solicitação criada. Confirme o e-mail para ativar o acesso.':'Credenciais verificadas.');loadRemote()}
function bind(){$$('.nav-item').forEach(b=>b.onclick=()=>showView(b.dataset.view));$$('[data-goto]').forEach(b=>b.onclick=()=>showView(b.dataset.goto));$('.mobile-menu').onclick=()=>$('.sidebar').classList.toggle('open');$('#openMission').onclick=()=>$('#missionModal').showModal();$('#openMission2').onclick=()=>$('#missionModal').showModal();$('#missionForm').onsubmit=saveMission;$$('[data-close]').forEach(b=>b.onclick=()=>$(`#${b.dataset.close}`).close());$('#profileButton').onclick=()=>$('#authModal').showModal();$('#authForm').onsubmit=auth;$('#authMode').onclick=()=>{authMode=authMode==='signin'?'signup':'signin';$('#authTitle').textContent=authMode==='signup'?'Solicitar credenciais':'Acessar sistema';$('#authMode').textContent=authMode==='signup'?'JÁ POSSUO ACESSO':'CRIAR ACESSO';$('#authHint').textContent=authMode==='signup'?'Novos perfis nascem como agentes; a mestra é definida administrativamente.':'Use as credenciais autorizadas pela Diretoria.'};$('#resetPassword').onclick=async()=>{const email=$('#authEmail').value.trim();if(!email)return toast('Informe o e-mail para receber a recuperação de senha.');const r=await data.resetPassword(email);toast(r?.error?r.error.message:'Se o e-mail existir, a recuperação foi enviada.')};document.addEventListener('click',e=>{const action=e.target.closest('.module-action');if(action)openModule(action.dataset.department);const member=e.target.closest('.edit-council');if(member)openModule('counselors',member.dataset.counselor);const anomaly=e.target.closest('[data-anomaly]');if(anomaly){document.body.classList.remove('anomaly-interferencia','anomaly-violacao','anomaly-contaminacao','anomaly-protocolo-vermelho','anomaly-manifestacao');if(anomaly.dataset.anomaly!=='clear'){document.body.classList.add('anomaly-'+anomaly.dataset.anomaly);toast(`Evento ${anomaly.dataset.anomaly.toUpperCase()} ativado. Nenhum dado foi modificado.`)}else toast('Evento narrativo encerrado.')}});$('#moduleForm').onsubmit=saveModule;$('#statControls').onclick=e=>{const k=e.target.dataset.stat;if(!k||!isMaster())return;stats[k]=Math.max(0,Math.min(maxStats[k],stats[k]+Number(e.target.dataset.change)));renderStats();toast(`${statNames[k]} atualizado nesta sessão.`)};$('#photoButton').onclick=()=>$('#photoInput').click();$('#avatarPreview').onclick=()=>$('#photoInput').click();$('#photoInput').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{$$('.avatar-self').forEach(a=>{a.style.backgroundImage=`url(${r.result})`;a.textContent=''});toast(data.configured?'Envie o retrato ao Storage privado pela ficha do agente.':'Pré-visualização aplicada apenas nesta sessão.')};r.readAsDataURL(f)};$('#analyseButton').onclick=()=>$('#riskModal').showModal();$('#calculateRisk').onclick=calculateRisk;$('#rollDice').onclick=()=>{const sides=Number($('#dieType').value),count=Math.max(1,Math.min(20,Number($('#diceAmount').value)||1)),bonus=Math.max(-99,Math.min(99,Number($('#diceBonus').value)||0)),rolls=Array.from({length:count},()=>Math.floor(Math.random()*sides)+1),total=rolls.reduce((a,b)=>a+b,0)+bonus;$('#diceDisplay strong').textContent=total;$('#diceDetails').textContent=$('#showIndividualDice').checked?`${count}d${sides}: [${rolls.join(', ')}] ${bonus>=0?'+':'−'} ${Math.abs(bonus)} · Total ${total}`:`${count}d${sides} · Total ${total}`};$('#newSession').onclick=()=>toast(isMaster()?'Use a Diretoria/Supabase para convocar e vincular uma sessão.':'A próxima sessão é sincronizada pela convocação da mestra.');$('#newAgent').onclick=()=>toast(isMaster()?'Cadastre o agente e vincule o perfil pela Diretoria.':'Apenas a mestra pode registrar agentes.');$('#openSheet').onclick=()=>openSheet(agents[0].id);$('#playerRoster').onclick=e=>e.target.dataset.agent&&openSheet(e.target.dataset.agent);$('#nextTurn').onclick=()=>{if(!isMaster())return toast('Somente a mestra controla a iniciativa.');initiative.push(initiative.shift());renderCombat();toast(`Turno de ${initiative[0].name}.`)};$('#confirmAttendance').onclick=()=>{$('#attendanceStatus').textContent=data.configured?'Presença enviada ao núcleo. A confirmação final depende da sessão vinculada.':'Presença confirmada nesta demonstração.';toast('Presença registrada.')};$('#clearNotes').onclick=()=>{$('#sessionNotes').value='';$('#notesSaved').textContent='Diário limpo nesta sessão'};$('#sessionNotes').oninput=()=>{$('#notesSaved').textContent=data.configured?'Rascunho local — publique pela sessão para compartilhar':'Rascunho desta sessão'};$('#terminalForm').onsubmit=e=>{e.preventDefault();runTerminal($('#terminalInput').value);$('#terminalInput').value=''}}
function calendar(){const d=['26','27','28','29','30','31',...Array.from({length:30},(_,i)=>String(i+1))];$('#calendarDays').innerHTML=d.map((x,i)=>`<div class="day ${i<6?'muted':''} ${x==='28'?'today':''} ${['29','5','12'].includes(x)?'event':''}"><span>${x}</span></div>`).join('')}
async function start(){bind();renderMissions();renderCouncil();renderStats();renderRoster();renderCombat();renderDepartments();calendar();if(!data.configured)toast('Modo demonstração: configure o Supabase para dados compartilhados e permissões reais.');await data.init();await loadRemote()}
start();
// Ações destrutivas ficam separadas dos cartões de consulta e sempre pedem confirmação.
function addRemovalControls() {
  if (!isMaster()) return;
  $$('#missionBoard .mission-card').forEach((card, index) => {
    if (!card.querySelector('[data-remove]')) card.insertAdjacentHTML('beforeend', `<button class="danger-button" data-remove="mission" data-id="${esc(missions[index].id)}">EXCLUIR MISSÃO</button>`);
  });
  $$('#playerRoster .player-card').forEach((card, index) => {
    if (!card.querySelector('[data-remove]')) card.insertAdjacentHTML('beforeend', `<button class="danger-button" data-remove="agent" data-id="${esc(agents[index].id)}">EXCLUIR AGENTE</button>`);
  });
  $$('#councilGrid .council-card').forEach((card, index) => {
    if (!card.querySelector('[data-remove]')) card.querySelector('.council-actions')?.insertAdjacentHTML('beforeend', `<button class="danger-button" data-remove="counselor" data-id="${esc(council[index].id)}">REMOVER</button>`);
  });
  Object.keys(departments).forEach((department) => {
    $$(`#${department} .record-list article`).forEach((article, index) => {
      if (!article.querySelector('[data-remove]')) article.insertAdjacentHTML('beforeend', `<button class="danger-button" data-remove="record" data-department="${department}" data-index="${index}">EXCLUIR</button>`);
    });
  });
}
const originalRenderMissions = renderMissions;
renderMissions = function wrappedRenderMissions() { originalRenderMissions(); addRemovalControls(); };
const originalRenderCouncil = renderCouncil;
renderCouncil = function wrappedRenderCouncil() { originalRenderCouncil(); addRemovalControls(); };
const originalRenderRoster = renderRoster;
renderRoster = function wrappedRenderRoster() { originalRenderRoster(); addRemovalControls(); };
const originalRenderDepartments = renderDepartments;
renderDepartments = function wrappedRenderDepartments() { originalRenderDepartments(); addRemovalControls(); };

document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-remove]');
  if (!button || !isMaster()) return;
  const kind = button.dataset.remove;
  const id = button.dataset.id;
  const confirmation = {
    mission: 'Excluir esta missão? Os vínculos de agentes e registros associados poderão ser removidos.',
    agent: 'Excluir este agente? A ficha e os registros vinculados poderão ser removidos.',
    counselor: 'Remover este conselheiro da campanha?',
    record: 'Excluir este registro ou objeto? Esta ação não pode ser desfeita.'
  }[kind];
  if (!window.confirm(confirmation)) return;
  let table, targetId = id, localCollection, localIndex;
  if (kind === 'mission') { table = 'missions'; localCollection = missions; localIndex = missions.findIndex((item) => item.id === id); }
  if (kind === 'agent') { table = 'agents'; localCollection = agents; localIndex = agents.findIndex((item) => item.id === id); }
  if (kind === 'counselor') { table = 'counselors'; localCollection = council; localIndex = council.findIndex((item) => item.id === id); }
  if (kind === 'record') {
    const department = button.dataset.department;
    table = departments[department].table;
    localCollection = records[department];
    localIndex = Number(button.dataset.index);
    const item = localCollection[localIndex];
    targetId = item?.id || data.insertedId(table, item?.title);
    if (data.configured && !targetId) return toast('Não foi possível identificar este registro remoto. Recarregue a lista antes de excluir.');
  }
  const isDatabaseId = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(targetId || ''));
  if (data.configured && isDatabaseId) {
    const result = await data.remove(table, { id: targetId });
    if (result?.error) return toast(`Não foi possível excluir: ${result.error.message}`);
  }
  if (localIndex >= 0) localCollection.splice(localIndex, 1);
  renderMissions(); renderRoster(); renderCouncil(); renderDepartments();
  toast('Registro excluído.');
});
renderMissions(); renderCouncil(); renderRoster(); renderDepartments();

const sheetOrigins = [
  {name:'Acadêmico', skills:['Ciências','Investigação'], power:'Saber é Poder'},
  {name:'Agente de Saúde', skills:['Intuição','Medicina'], power:'Técnica Medicinal'},
  {name:'Amnésico', skills:[], power:'Vislumbres do Passado', flexibleSkillCount:2, flexibleSkillLabel:'2 perícias definidas pela mestra'},
  {name:'Artista', skills:['Artes','Enganação'], power:'Magnum Opus'},
  {name:'Atleta', skills:['Acrobacia','Atletismo'], power:'110%'},
  {name:'Chef', skills:['Fortitude','Profissão (cozinheiro)'], power:'Ingrediente Secreto'},
  {name:'Criminoso', skills:['Crime','Furtividade'], power:'O Crime Compensa'},
  {name:'Cultista Arrependido', skills:['Ocultismo','Religião'], power:'Traços do Outro Lado'},
  {name:'Desgarrado', skills:['Fortitude','Sobrevivência'], power:'Calejado', initialModifiers:{hpPerFiveNex:1}},
  {name:'Engenheiro', skills:['Profissão','Tecnologia'], power:'Ferramenta Favorita'},
  {name:'Executivo', skills:['Diplomacia','Profissão'], power:'Processo Otimizado'},
  {name:'Investigador', skills:['Investigação','Percepção'], power:'Faro para Pistas'},
  {name:'Lutador', skills:['Luta','Reflexos'], power:'Mão Pesada'},
  {name:'Magnata', skills:['Diplomacia','Pilotagem'], power:'Patrocinador da Ordem'},
  {name:'Mercenário', skills:['Iniciativa','Intimidação'], power:'Posição de Combate'},
  {name:'Militar', skills:['Pontaria','Tática'], power:'Para Bellum'},
  {name:'Operário', skills:['Fortitude','Profissão'], power:'Ferramenta de Trabalho'},
  {name:'Policial', skills:['Percepção','Pontaria'], power:'Patrulha'},
  {name:'Religioso', skills:['Religião','Vontade'], power:'Acalentar'},
  {name:'Servidor Público', skills:['Intuição','Vontade'], power:'Espírito Cívico'},
  {name:'Teórico da Conspiração', skills:['Investigação','Ocultismo'], power:'Eu Já Sabia'},
  {name:'T.I.', skills:['Investigação','Tecnologia'], power:'Motor de Busca'},
  {name:'Trabalhador Rural', skills:['Adestramento','Sobrevivência'], power:'Desbravador'},
  {name:'Trambiqueiro', skills:['Crime','Enganação'], power:'Impostor'},
  {name:'Universitário', skills:['Atualidades','Investigação'], power:'Dedicação', initialModifiers:{pe:1,limitPe:1}},
  {name:'Vítima', skills:['Reflexos','Vontade'], power:'Cicatrizes Psicológicas', initialModifiers:{sanityPerFiveNex:1}},
  {name:'Amigo dos Animais', skills:['Adestramento','Percepção'], power:'Companheiro Animal', source:'Sobrevivendo ao Horror'},
  {name:'Astronauta', skills:['Ciências','Fortitude'], power:'Acostumado ao Extremo', source:'Sobrevivendo ao Horror'},
  {name:'Chef do Outro Lado', skills:['Ocultismo','Profissão (cozinheiro)'], power:'Fome do Outro Lado', source:'Sobrevivendo ao Horror'},
  {name:'Colegial', skills:['Atualidades','Tecnologia'], power:'Poder da Amizade', source:'Sobrevivendo ao Horror'},
  {name:'Cosplayer', skills:['Artes','Vontade'], power:'Não é Fantasia, é Cosplay!', source:'Sobrevivendo ao Horror'},
  {name:'Diplomata', skills:['Atualidades','Diplomacia'], power:'Conexões', source:'Sobrevivendo ao Horror'},
  {name:'Explorador', skills:['Fortitude','Sobrevivência'], power:'Manual do Sobrevivente', source:'Sobrevivendo ao Horror'},
  {name:'Experimento', skills:['Atletismo','Fortitude'], power:'Mutação', source:'Sobrevivendo ao Horror'},
  {name:'Fanático por Criaturas', skills:['Investigação','Ocultismo'], power:'Conhecimento Oculto', source:'Sobrevivendo ao Horror'},
  {name:'Fotógrafo', skills:['Artes','Percepção'], power:'Através da Lente', source:'Sobrevivendo ao Horror'},
  {name:'Inventor Paranormal', skills:['Profissão (engenheiro)','Vontade'], power:'Invenção Paranormal', source:'Sobrevivendo ao Horror'},
  {name:'Jovem Místico', skills:['Ocultismo','Religião'], power:'A Culpa é das Estrelas', source:'Sobrevivendo ao Horror'},
  {name:'Legista do Turno da Noite', skills:['Ciências','Medicina'], power:'Luto Habitual', source:'Sobrevivendo ao Horror'},
  {name:'Mateiro', skills:['Percepção','Sobrevivência'], power:'Mapa Celeste', source:'Sobrevivendo ao Horror'},
  {name:'Mergulhador', skills:['Atletismo','Fortitude'], power:'Fôlego de Nadador', source:'Sobrevivendo ao Horror', initialModifiers:{hp:5}},
  {name:'Motorista', skills:['Pilotagem','Reflexos'], power:'Mãos no Volante', source:'Sobrevivendo ao Horror'},
  {name:'Nerd Entusiasta', skills:['Ciências','Tecnologia'], power:'O Inteligentão', source:'Sobrevivendo ao Horror'},
  {name:'Profetizado', skills:['Vontade'], power:'Luta ou Fuga', source:'Sobrevivendo ao Horror', flexibleSkillCount:1, flexibleSkillLabel:'1 perícia relacionada à premonição'},
  {name:'Psicólogo', skills:['Intuição','Profissão (psicólogo)'], power:'Terapia', source:'Sobrevivendo ao Horror'},
  {name:'Repórter Investigativo', skills:['Atualidades','Investigação'], power:'Encontrar a Verdade', source:'Sobrevivendo ao Horror'}
];
const sheetSkills = ['Acrobacia','Adestramento','Artes','Atletismo','Atualidades','Ciências','Crime','Diplomacia','Enganação','Fortitude','Furtividade','Iniciativa','Intimidação','Intuição','Investigação','Luta','Medicina','Ocultismo','Percepção','Pilotagem','Pontaria','Profissão','Profissão (cozinheiro)','Profissão (engenheiro)','Profissão (psicólogo)','Reflexos','Religião','Sobrevivência','Tática','Tecnologia','Vontade'];
const classCreationRules = {
  Combatente:{skills:1, hp:'20 + Vigor', pe:'2 + Presença', sanity:'12', features:['Ataque Especial'], proficiencies:['Armas simples e táticas','Proteções leves e pesadas'], note:'Combatente: treinamento adicional em 1 perícia à escolha, mais Intelecto. PV iniciais 20 + Vigor; PE iniciais 2 + Presença; SAN inicial 12.'},
  Especialista:{skills:7, hp:'16 + Vigor', pe:'3 + Presença', sanity:'16', features:['Eclético','Perito'], proficiencies:['Armas simples','Proteções leves'], note:'Especialista: treinamento adicional em 7 perícias à escolha. PV iniciais 16 + Vigor; PE iniciais 3 + Presença; SAN inicial 16.'},
  Ocultista:{skills:3, hp:'12 + Vigor', pe:'4 + Presença', sanity:'20', features:['Escolhido pelo Outro Lado'], proficiencies:['Armas simples'], note:'Ocultista: treinamento adicional em 3 perícias à escolha. PV iniciais 12 + Vigor; PE iniciais 4 + Presença; SAN inicial 20.'},
  Sobrevivente:{skills:1, hp:'8 + Vigor', pe:'2 + Presença', sanity:'8', attributePoints:3, initialNex:0, features:['Empenho'], proficiencies:['Armas simples'], note:'Sobrevivente (Sobrevivendo ao Horror): NEX 0% e estágio 1. Escolha 1 perícia, mais Intelecto. PV iniciais 8 + Vigor; PE iniciais 2 + Presença; SAN inicial 8. A progressão posterior é por estágios e depende da campanha.'}
};
let builderStep = 0;
let originFilter = 'all';
let originSearchQuery = '';
let builderAttributes = {agi:1, for:1, int:1, pre:1, vig:1};
const builderAttributeNames = {agi:'AGILIDADE',for:'FORÇA',int:'INTELECTO',pre:'PRESENÇA',vig:'VIGOR'};
const builderAttributeHelp = {agi:'reflexos e precisão',for:'potência física',int:'raciocínio e conhecimento',pre:'força de personalidade',vig:'resistência corporal'};
function selectedOrigin(){return sheetOrigins.find(origin=>origin.name===$('#builderOrigin').value)}
function originSkills(){return selectedOrigin()?.skills||[]}
function originFlexibleSkillCount(){return selectedOrigin()?.flexibleSkillCount||0}
function sheetStats(){const rule=classCreationRules[$('#builderClass').value],origin=selectedOrigin(),modifiers=origin?.initialModifiers||{},nex=Number($('#builderNex').value)||0;const hp=parseInt(rule.hp,10)+builderAttributes.vig+(modifiers.hp||0)+(modifiers.hpPerFiveNex?Math.floor(nex/5)*modifiers.hpPerFiveNex:0),pe=parseInt(rule.pe,10)+builderAttributes.pre+(modifiers.pe||0),sanity=Math.floor(Number(rule.sanity)*(origin?.name==='Cultista Arrependido' ? .5 : 1))+(modifiers.sanity||0)+(modifiers.sanityPerFiveNex?Math.floor(nex/5)*modifiers.sanityPerFiveNex:0),limitPe=(rule.initialNex===0?1:Math.max(1,Math.ceil(nex/5)))+(modifiers.limitPe||0);return {hp,pe,sanity,limitPe}}
function attributeSpent(){return Object.values(builderAttributes).reduce((sum,value)=>sum+Math.max(0,value-1),0)}
function attributeBudget(){const rule=classCreationRules[$('#builderClass')?.value]||classCreationRules.Combatente;return (rule.attributePoints??4)+(Object.values(builderAttributes).includes(0)?1:0)}
function syncBuilderClassRules(){const classSelect=$('#builderClass');if(![...classSelect.options].some(option=>option.value==='Sobrevivente'))classSelect.add(new Option('Sobrevivente · suplemento','Sobrevivente'));const rule=classCreationRules[classSelect.value];const nex=$('#builderNex');if(rule.initialNex===0){nex.value=0;nex.min=0;nex.max=0}else{nex.value=5;nex.min=5;nex.max=5}const protocol=$('#builderProtocol');if(protocol)protocol.textContent=rule.initialNex===0?'PROTOCOLO IECP · SOBREVIVENTE · ESTÁGIO 1':'PROTOCOLO IECP · NEX 5%';const attributeNote=$('.builder-page[data-builder-page="2"] .builder-note');if(attributeNote)attributeNote.textContent='Todos os atributos começam em 1. Use os controles ou digite diretamente no d20: os valores são livres para a configuração da mesa.'}
function extraSkillBudget(){const rule=classCreationRules[$('#builderClass').value];return rule.skills+builderAttributes.int+originFlexibleSkillCount()}
function trainedSkills(){return $$('.skill-toggle input:checked').map(input=>input.value)}
function renderOriginPreview(){const origin=selectedOrigin(),preview=$('#originPreview');if(!origin){preview.innerHTML='<span>ARQUIVO DE ORIGENS</span><strong>Selecione uma origem</strong><p>As perícias e o poder da escolha aparecerão aqui para revisão.</p>';return}const skills=origin.flexibleSkillCount?[...origin.skills,origin.flexibleSkillLabel]:origin.skills;preview.innerHTML=`<span>ORIGEM SELECIONADA</span><strong>${esc(origin.name)}</strong><div><b>PERÍCIAS</b><p>${esc(skills.join(' · '))}</p></div><div><b>PODER DE ORIGEM</b><p>${esc(origin.power)}</p></div><small>${origin.source?esc(origin.source):'Livro base de Ordem Paranormal RPG'}</small>`}
function originSource(origin){return origin.source?'supplement':'base'}
function originSourceLabel(origin){return origin.source?'SOBREVIVENDO AO HORROR':'LIVRO BASE'}
function renderOriginBrowserStatus(visible){let status=$('#originBrowserStatus');if(!status){$('.origin-toolbar').insertAdjacentHTML('afterend','<div class="origin-browser-status" id="originBrowserStatus"></div>');status=$('#originBrowserStatus')}const selected=selectedOrigin();const filterLabel={all:'Todos os livros',base:'Livro base',supplement:'Sobrevivendo ao Horror'}[originFilter];status.innerHTML=`<span><b>${visible.length}</b> de ${sheetOrigins.length} origens · ${esc(filterLabel)}</span>${originSearchQuery?'<button type="button" data-clear-origin-search>Limpar busca</button>':''}${selected?`<small>Selecionada: <strong>${esc(selected.name)}</strong></small>`:''}`}
function renderBuilderOrigins(){const query=originSearchQuery.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const visible=sheetOrigins.filter(origin=>{const filterOk=originFilter==='all'||originFilter===originSource(origin);const searchable=[origin.name,origin.power,...origin.skills,origin.source||'livro base'].join(' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();return filterOk&&searchable.includes(query)}).sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));const choices=$('#originChoices');choices.setAttribute('role','listbox');choices.innerHTML=visible.map(origin=>{const selected=$('#builderOrigin').value===origin.name;const skills=origin.flexibleSkillCount?[...origin.skills,origin.flexibleSkillLabel]:origin.skills;return `<button type="button" class="origin-choice ${selected?'selected':''}" data-origin-name="${esc(origin.name)}" aria-selected="${selected}"><i aria-hidden="true">${origin.source?'SH':'OP'}</i><span class="origin-choice-copy"><strong>${esc(origin.name)}</strong><small>${esc(skills.join(' · '))}</small></span><span class="origin-choice-power">${esc(origin.power)}</span><b>${originSourceLabel(origin)}</b></button>`}).join('')||'<div class="origin-empty"><strong>Nenhuma origem encontrada</strong><span>Tente outro termo ou remova os filtros ativos.</span></div>';$$('#originFilters [data-origin-filter]').forEach(button=>button.classList.toggle('active',button.dataset.originFilter===originFilter));renderOriginBrowserStatus(visible);renderOriginPreview()}
function renderBuilderAttributes(){$('#attributeAllocator').innerHTML=Object.keys(builderAttributes).map(key=>{const value=builderAttributes[key],percentage=Math.min(100,Math.max(0,value*10));return `<article data-attribute-card="${key}"><header><span>${key.toUpperCase()}</span><strong>${builderAttributeNames[key]}</strong><small>${builderAttributeHelp[key]}</small></header><div class="attribute-meter" aria-label="${builderAttributeNames[key]}: ${value}"><i style="width:${percentage}%"></i></div><div class="attribute-value"><button type="button" aria-label="Reduzir ${builderAttributeNames[key]}" data-attribute="${key}" data-delta="-1">−</button><label class="attribute-die" aria-label="Valor de ${builderAttributeNames[key]}"><input type="number" min="0" step="1" value="${value}" data-attribute-input="${key}" /></label><button type="button" aria-label="Aumentar ${builderAttributeNames[key]}" data-attribute="${key}" data-delta="1">+</button></div></article>`}).join('');const highest=Math.max(...Object.values(builderAttributes));$('#attributeBudget').innerHTML=`<i>⌬</i><span>ATRIBUTOS LIVRES</span><strong>${highest}</strong><small>Maior valor atual · edite qualquer d20 diretamente ou use + / −</small>`;$('#attributeBudget').classList.remove('invalid')}
function renderBuilderSkills(){const origin=originSkills(),budget=extraSkillBudget(),trained=trainedSkills(),flexible=selectedOrigin()?.flexibleSkillLabel;$('#classRules').textContent=classCreationRules[$('#builderClass').value].note;$('#skillChoices').innerHTML=sheetSkills.map(skill=>{const fromOrigin=origin.includes(skill), checked=fromOrigin||trained.includes(skill);return `<label class="skill-toggle ${fromOrigin?'origin-skill':''}"><input type="checkbox" value="${skill}" ${checked?'checked':''} ${fromOrigin?'disabled':''}/><span>${skill}</span>${fromOrigin?'<small>ORIGEM</small>':''}</label>`}).join('');const selectedExtra=$$('.skill-toggle input:checked').filter(input=>!origin.includes(input.value)).length;$('#skillBudget').textContent=`Perícias escolhidas: ${selectedExtra}/${budget}${flexible?` · inclui ${flexible}`:''} · origem: ${origin.join(' e ')||'selecione uma origem'}`;$('#skillBudget').classList.toggle('invalid',selectedExtra!==budget);if(typeof renderBuilderTrailOptions==='function')renderBuilderTrailOptions()}
function updateBuilderPages(){ $$('.builder-page').forEach(page=>page.classList.toggle('active',Number(page.dataset.builderPage)===builderStep));$$('.builder-steps li').forEach((step,index)=>step.classList.toggle('active',index===builderStep));$('#builderBack').hidden=builderStep===0;$('#builderNext').hidden=builderStep===4;$('#builderSave').hidden=builderStep!==4;if(builderStep===1)renderBuilderOrigins();if(builderStep===2)renderBuilderAttributes();if(builderStep===3)renderBuilderSkills();if(builderStep===4)renderBuilderReview() }
function validateBuilderStep(){if(builderStep===0)return $('#builderName').reportValidity();if(builderStep===1){if(!selectedOrigin()){toast('Selecione uma origem.');return false}return true}if(builderStep===2)return true;if(builderStep===3){const extra=$$('.skill-toggle input:checked').filter(input=>!originSkills().includes(input.value)).length;if(extra!==extraSkillBudget()){toast(`Selecione exatamente ${extraSkillBudget()} treinamentos adicionais.`);return false}return true}return true}
function renderBuilderReview(){const origin=selectedOrigin(), rule=classCreationRules[$('#builderClass').value], totalSkills=[...new Set([...originSkills(),...trainedSkills()])],trailName=$('#builderTrail')?.selectedOptions[0]?.textContent||'Escolher depois',stats=sheetStats();$('#sheetReview').innerHTML=`<div><span>AGENTE</span><strong>${esc($('#builderName').value||'Sem identificação')}</strong><small>${esc($('#builderCodename').value||'Sem codinome')} · NEX ${$('#builderNex').value}%</small></div><div><span>ORIGEM</span><strong>${esc(origin?.name||'—')}</strong><small>${esc(origin?.power||'')}</small></div><div><span>CLASSE</span><strong>${esc($('#builderClass').value)}</strong><small>PV ${stats.hp} · PE ${stats.pe} · SAN ${stats.sanity} · Limite ${stats.limitPe} PE</small></div><div><span>RECURSOS INICIAIS</span><strong>${esc(rule.features.join(' · '))}</strong><small>Proficiências: ${esc(rule.proficiencies.join(', '))}</small></div><div><span>TRILHA</span><strong>${esc(trailName)}</strong><small>Escolhida a partir de NEX 10%; aplicação depende da confirmação da ficha.</small></div><div class="review-wide"><span>ATRIBUTOS E PERÍCIAS</span><strong>${Object.entries(builderAttributes).map(([key,value])=>`${builderAttributeNames[key]} ${value}`).join(' · ')}</strong><small>Perícias treinadas: ${esc(totalSkills.join(', '))}</small></div>`}
function resetBuilder(){builderStep=0;originFilter='all';originSearchQuery='';builderAttributes={agi:1,for:1,int:1,pre:1,vig:1};$('#sheetBuilderForm').reset();$('#builderNex').value=5;$('#originSearch').value='';syncBuilderClassRules();renderBuilderOrigins();renderBuilderAttributes();renderBuilderSkills();updateBuilderPages()}
async function saveBuiltSheet(event){event.preventDefault();if(!validateBuilderStep())return;const origin=selectedOrigin(),className=$('#builderClass').value,rule=classCreationRules[className],stats=sheetStats(),name=$('#builderName').value.trim(),code=`IECP-${String(Date.now()).slice(-5)}`,trail=typeof findTrailById==='function'?findTrailById($('#builderTrail')?.value):null,sheet={id:`demo-${Date.now()}`,name,initial:name[0].toUpperCase(),role:`${className} · ${code}`,nex:`${$('#builderNex').value}%`,vida:`${stats.hp}/${stats.hp}`,esforco:`${stats.pe}/${stats.pe}`,sanidade:`${stats.sanity}/${stats.sanity}`,inventory:'Atribuição de arsenal pendente.',trail:trail?.name||'',trailId:trail?.id||'',attributes:{...builderAttributes},notes:`Fontes: Ordem Paranormal RPG v1.2 e Sobrevivendo ao Horror v1.2. Origem: ${origin.name}. Poder de origem: ${origin.power}. Habilidades iniciais: ${rule.features.join(', ')}. Proficiências: ${rule.proficiencies.join(', ')}. Perícias: ${[...new Set([...originSkills(),...trainedSkills()])].join(', ')}.${trail?` Trilha confirmada: ${trail.name}.`:''}`};if(data.configured){const agentResult=await data.insert('agents',{code,name,codename:$('#builderCodename').value.trim()||null,age:Number($('#builderAge').value)||null,rank:$('#builderRank').value.trim()||'Agente',class:className,origin:origin.name,nex:Number($('#builderNex').value),description:$('#builderDescription').value.trim(),editable_fields:['description','personal_notes']});if(agentResult?.error)return toast(`Não foi possível criar a ficha: ${agentResult.error.message}`);sheet.id=agentResult.data.id;const attributesResult=await data.insert('agent_attributes',{agent_id:sheet.id,vida_current:stats.hp,vida_max:stats.hp,effort_current:stats.pe,effort_max:stats.pe,sanity_current:stats.sanity,sanity_max:stats.sanity,attributes:builderAttributes});if(attributesResult?.error)toast(`Ficha criada, mas atributos pendentes: ${attributesResult.error.message}`);const detailsResult=await data.insert('agent_character_sheets',{agent_id:sheet.id,origin_power:origin.power,background:$('#builderDescription').value.trim(),class_features:rule.features,ruleset:'Ordem Paranormal RPG v1.2 + Sobrevivendo ao Horror v1.2',source_books:['Ordem Paranormal RPG v1.2','Sobrevivendo ao Horror v1.2']});if(detailsResult?.error)toast(`Ficha criada, mas detalhes pendentes: ${detailsResult.error.message}`);if(trail){const trailResult=await data.upsert('agent_trails',{agent_id:sheet.id,trail_id:trail.id,application_snapshot:{nex:Number($('#builderNex').value),source:'sheet_builder'}});if(trailResult?.error)toast(`Ficha criada, mas a trilha não foi vinculada: ${trailResult.error.message}`)}const skills=[...new Set([...originSkills(),...trainedSkills()])];for(const skill of skills)await data.insert('agent_skills',{agent_id:sheet.id,name:skill,value:5});}agents.push(sheet);renderRoster();$('#sheetBuilder').close();toast(data.configured?'Ficha registrada e enviada para revisão da mestra.':'Ficha criada nesta demonstração. Configure o Supabase para persistir.');}
$('#newAgent').onclick=()=>{if(!isMaster())return toast('Apenas a mestra pode registrar agentes.');resetBuilder();$('#sheetBuilder').showModal()};
$('#builderBack').onclick=()=>{builderStep=Math.max(0,builderStep-1);updateBuilderPages()};
$('#builderNext').onclick=()=>{if(validateBuilderStep()){builderStep=Math.min(4,builderStep+1);updateBuilderPages()}};
$('#originChoices').onclick=event=>{const choice=event.target.closest('[data-origin-name]');if(!choice)return;$('#builderOrigin').value=choice.dataset.originName;renderBuilderOrigins();renderBuilderSkills()};
document.addEventListener('click',event=>{if(!event.target.closest('[data-clear-origin-search]'))return;originSearchQuery='';$('#originSearch').value='';renderBuilderOrigins()});
$('#originSearch').oninput=event=>{originSearchQuery=event.target.value.trim();renderBuilderOrigins()};
$('#originFilters').onclick=event=>{const button=event.target.closest('[data-origin-filter]');if(!button)return;originFilter=button.dataset.originFilter;renderBuilderOrigins()};
$('#attributeAllocator').onclick=event=>{const key=event.target.dataset.attribute,delta=Number(event.target.dataset.delta);if(!key||!delta)return;builderAttributes[key]=Math.max(0,builderAttributes[key]+delta);renderBuilderAttributes();renderBuilderSkills()};
$('#attributeAllocator').onchange=event=>{const key=event.target.dataset.attributeInput;if(!key)return;const value=Math.floor(Number(event.target.value));builderAttributes[key]=Number.isFinite(value)?Math.max(0,value):0;renderBuilderAttributes();renderBuilderSkills()};
$('#attributePresets').onclick=event=>{const preset=event.target.dataset.preset;if(!preset)return;const presets={equilibrado:{agi:2,for:2,int:2,pre:2,vig:1},combate:{agi:2,for:3,int:1,pre:1,vig:2},intelecto:{agi:1,for:1,int:3,pre:2,vig:2},presenca:{agi:1,for:1,int:2,pre:3,vig:2},reset:{agi:1,for:1,int:1,pre:1,vig:1}};builderAttributes={...presets[preset]};renderBuilderAttributes();renderBuilderSkills();toast(preset==='reset'?'Distribuição redefinida.':`Configuração ${preset.toUpperCase()} aplicada.`)};
$('#builderClass').onchange=()=>{syncBuilderClassRules();renderBuilderAttributes();renderBuilderSkills()};
$('#skillChoices').onchange=event=>{const skill=event.target.value,origin=originSkills(),chosen=trainedSkills().filter(value=>!origin.includes(value));if(event.target.checked&&!origin.includes(skill)&&chosen.length>extraSkillBudget()){event.target.checked=false;toast(`O limite é ${extraSkillBudget()} treinamentos adicionais.`)}renderBuilderSkills()};
$('#sheetBuilderForm').onsubmit=saveBuiltSheet;
// Persiste o histórico somente quando há uma sessão autenticada e uma missão real.
// O cálculo acima continua disponível em modo demonstração, sem simular sincronização.
$('#calculateRisk').addEventListener('click', async () => {
  if (!data.configured || !isMaster() || !profile || String(missions[0]?.id || '').startsWith('demo')) return;
  const score = Number($('#riskScore').textContent.replace('%', ''));
  if (!Number.isFinite(score)) return;
  const result = await data.insert('maria_analyses', {
    mission_id: missions[0].id,
    requested_by: profile.id,
    inputs: { threat: Number($('#riskThreat').value), agents: Number($('#riskAgents').value), nex_average: Number($('#riskNex').value), unknowns: $('#riskUnknown').checked },
    risk_score: score,
    risk_label: $('#riskLabel').textContent,
    rationale: $('#riskText').textContent,
    attention_factors: $('#riskUnknown').checked ? ['Informações desconhecidas'] : [],
    recommendations: ['Revisar os protocolos antes do deslocamento.'],
    unknowns: $('#riskUnknown').checked ? ['Variáveis marcadas pela mestra'] : []
  });
  if (result?.error) toast(`Análise calculada, mas não registrada: ${result.error.message}`);
  else toast('Análise registrada no histórico da M.A.R.I.A.');
});

// --- Recomendador de trilhas -------------------------------------------------
// O catálogo é deliberadamente vazio: a mesa informa a fonte e confirma o que é
// aplicável à sua versão do sistema. Assim, sugestões nunca passam por regra oficial.
let trailCatalog = [];
let trailAssignments = new Map();
let comparedTrailIds = [];
let latestTrailProfile = null;
let editingTrailId = null;
const LOCAL_TRAIL_CATALOG_KEY = 'iecp.trail-catalog.v1';

function safeLocalTrailCatalog() {
  try { return JSON.parse(localStorage.getItem(LOCAL_TRAIL_CATALOG_KEY) || '[]'); }
  catch (_) { return []; }
}
function persistLocalTrailCatalog() { localStorage.setItem(LOCAL_TRAIL_CATALOG_KEY, JSON.stringify(trailCatalog)); }
function listify(value) { return String(value || '').split(/[\n,]/).map(item => item.trim()).filter(Boolean); }
function findTrailById(id) { return trailCatalog.find(trail => String(trail.id) === String(id)); }
function numericNex(value) { return Number(String(value || 0).replace(/[^0-9]/g, '')) || 0; }
function classFromAgent(agent) { return String(agent?.role || '').split('·')[0].trim(); }
function validImageUrl(value) { try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) ? url.href : ''; } catch (_) { return ''; } }
function parseAbilities(value) {
  return String(value || '').split('\n').map(line => line.trim()).filter(Boolean).map(line => {
    const [nex = '', name = '', description = ''] = line.split('|').map(part => part.trim());
    return { nex: Math.max(0, Math.min(99, Number(nex) || 0)), name, description };
  }).filter(ability => ability.name).sort((a, b) => a.nex - b.nex);
}
function parseSynergies(value) {
  const grouped = { attributes: [], powers: [], equipment: [], skills: [], rituals: [], notes: '' };
  String(value || '').split('\n').map(line => line.trim()).filter(Boolean).forEach(line => {
    const [rawKind, ...rest] = line.split('|'); const kind = TrailRecommender.normalize(rawKind);
    const item = rest.join('|').trim() || rawKind.trim();
    const key = { atributo:'attributes', atributos:'attributes', poder:'powers', poderes:'powers', equipamento:'equipment', equipamentos:'equipment', pericia:'skills', pericias:'skills', ritual:'rituals', rituais:'rituals' }[kind];
    if (key) grouped[key].push(item); else grouped.notes += `${grouped.notes ? ' · ' : ''}${item}`;
  });
  return grouped;
}
function serializeSynergies(synergies = {}) {
  return [
    ...(synergies.attributes || []).map(item => `Atributo | ${item}`),
    ...(synergies.powers || []).map(item => `Poder | ${item}`),
    ...(synergies.equipment || []).map(item => `Equipamento | ${item}`),
    ...(synergies.skills || []).map(item => `Perícia | ${item}`),
    ...(synergies.rituals || []).map(item => `Ritual | ${item}`),
    synergies.notes ? `Nota | ${synergies.notes}` : ''
  ].filter(Boolean).join('\n');
}
function trailImage(trail) {
  const url = validImageUrl(trail.imageUrl || trail.image_url);
  return url ? `<img src="${esc(url)}" alt="Imagem de ${esc(trail.name)}" loading="lazy" />` : '<span aria-hidden="true">✦</span>';
}
function normalizeRemoteTrail(row) {
  return {
    id: row.id, name: row.name, className: row.class_name, description: row.description,
    minNex: row.min_nex, complexity: row.complexity, styles: row.styles || [], metrics: row.metrics || {}, characteristics: row.characteristics || '',
    requirements: row.requirements || '', strengths: row.strengths || '', limitations: row.limitations || '',
    abilities: row.abilities || [], synergies: row.synergies || {}, combos: row.combos || [], strategies: row.strategies || [],
    imageUrl: row.image_url || '', source: row.source_label || '', confirmed: Boolean(row.confirmed)
  };
}
function toRemoteTrail(trail) {
  return { name: trail.name, class_name: trail.className, description: trail.description, min_nex: trail.minNex,
    complexity: trail.complexity, styles: trail.styles, metrics: trail.metrics, requirements: trail.requirements,
    characteristics: trail.characteristics || '', strengths: trail.strengths, limitations: trail.limitations, abilities: trail.abilities, synergies: trail.synergies,
    combos: trail.combos, strategies: trail.strategies || [], image_url: trail.imageUrl || null, source_label: trail.source || null,
    confirmed: trail.confirmed, created_by: profile?.id || null };
}
function updateTrailCatalogStatus() {
  const total = trailCatalog.length;
  $('#trailCount').textContent = String(total).padStart(2, '0');
  $('#trailCatalogNumber').textContent = total;
  $('#trailCatalogTitle').textContent = total ? 'Catálogo da campanha' : 'Catálogo aguardando dados';
  $('#trailCatalogHint').textContent = total
    ? `${trailCatalog.filter(trail => trail.confirmed).length} registro(s) marcado(s) como conferido(s).`
    : 'Cadastre as trilhas autorizadas pela sua mesa para iniciar recomendações.';
}
function renderTrailAgentOptions() {
  const select = $('#trailAgent'); if (!select) return;
  const chosen = select.value;
  select.innerHTML = '<option value="">Personagem novo / sem ficha</option>' + agents.map(agent => `<option value="${esc(agent.id)}">${esc(agent.name)} · ${esc(agent.role)} · NEX ${esc(agent.nex)}</option>`).join('');
  select.value = [...select.options].some(option => option.value === chosen) ? chosen : '';
}
function renderBuilderTrailOptions() {
  const select = $('#builderTrail'); if (!select) return;
  const previous = select.value;
  const className = $('#builderClass')?.value;
  const nex = Number($('#builderNex')?.value) || 5;
  const options = trailCatalog.filter(trail => trail.className === className && Number(trail.minNex) <= nex);
  select.innerHTML = '<option value="">Escolher depois / usar recomendador</option>' + options.map(trail => `<option value="${esc(trail.id)}">${esc(trail.name)}${trail.confirmed ? '' : ' · conferir'}</option>`).join('');
  select.value = options.some(trail => String(trail.id) === previous) ? previous : '';
}
function profileFromForm() {
  const agent = agents.find(item => String(item.id) === $('#trailAgent').value);
  return {
    agent, className: $('#trailClass').value, style: $('#trailStyle').value, priority: $('#trailPriority').value,
    nex: Number($('#trailNex').value) || 0, complexity: $('#trailComplexity').value,
    preferences: $('#trailPreferences').value.trim(), attributes: agent?.attributes || null
  };
}
function buildSuggestions(trail) {
  const synergy = trail.synergies || {};
  const blocks = [
    ['ATRIBUTOS', synergy.attributes], ['PODERES', synergy.powers], ['PERÍCIAS', synergy.skills],
    ['EQUIPAMENTOS', synergy.equipment], ['RITUAIS', synergy.rituals], ['COMBOS', trail.combos], ['ESTRATÉGIAS POR RODADA', trail.strategies]
  ].filter(([, items]) => items?.length);
  if (!blocks.length) return '<p class="trail-muted">A mesa ainda não cadastrou sugestões de build para esta trilha.</p>';
  return blocks.map(([label, items]) => `<div><b>${label}</b><p>${items.map(esc).join(' · ')}</p></div>`).join('');
}
function renderTrailResults(results, profile) {
  const container = $('#trailResults');
  if (!trailCatalog.length) {
    container.innerHTML = '<div class="trail-empty"><i>⊘</i><h2>Catálogo vazio</h2><p>Não há trilhas cadastradas. Cadastre dados autorizados pela mesa antes de recomendar escolhas.</p><button class="primary-button" type="button" data-open-trail-catalog>CADASTRAR PRIMEIRA TRILHA</button></div>';
    return;
  }
  if (!results.length) {
    container.innerHTML = `<div class="trail-empty"><i>⌕</i><h2>Nenhuma trilha elegível</h2><p>Não há cadastro para ${esc(profile.className)} no NEX ${profile.nex}. O filtro exclui classe incompatível e NEX mínimo não atendido.</p></div>`;
    return;
  }
  container.innerHTML = `<div class="trail-results-head"><div><p class="section-label">RESULTADO · TOP ${results.length}</p><h2>Trilhas mais compatíveis</h2></div><p>A porcentagem mede compatibilidade com este perfil; não é uma classificação universal.</p></div><div class="trail-card-grid">${results.map((trail, index) => {
    const abilities = trail.abilities.filter(ability => Number(ability.nex) <= profile.nex).slice(-3);
    return `<article class="trail-card ${index === 0 ? 'best' : ''}"><div class="trail-card-top"><div class="trail-image">${trailImage(trail)}</div><div><span>RECOMENDAÇÃO ${String(index + 1).padStart(2, '0')}</span><h3>${esc(trail.name)}</h3><small>${esc(trail.className)} · NEX ${trail.minNex}+ · ${esc(trail.complexity)}</small></div><b class="trail-score">${trail.score}<small>%</small></b></div><p class="trail-description">${esc(trail.description)}</p>${trail.characteristics ? `<p class="trail-characteristics"><b>CARACTERÍSTICAS</b>${esc(trail.characteristics)}</p>` : ''}<div class="trail-source ${trail.confirmed ? 'confirmed' : ''}">${trail.confirmed ? '● DADO CONFERIDO' : '◌ CONFERIR COM A MESA'}${trail.source ? ` · ${esc(trail.source)}` : ''}</div><div class="trail-reasons"><b>POR QUE ESTA RECOMENDAÇÃO</b><ul>${trail.reasons.map(reason => `<li>${esc(reason)}</li>`).join('')}</ul></div><div class="trail-detail-grid"><div><b>PONTOS FORTES</b><p>${esc(trail.strengths || 'Não cadastrado.')}</p></div><div><b>LIMITAÇÕES</b><p>${esc(trail.limitations || 'Não cadastradas.')}</p></div></div><details><summary>HABILIDADES IMPORTANTES (${abilities.length})</summary>${abilities.length ? abilities.map(ability => `<div class="trail-ability"><b>${ability.nex}% · ${esc(ability.name)}</b><span>${esc(ability.description)}</span></div>`).join('') : '<p class="trail-muted">Nenhuma habilidade cadastrada para este NEX.</p>'}</details><details><summary>SINERGIAS, BUILDS E COMBOS</summary><div class="trail-builds">${buildSuggestions(trail)}</div></details><p class="trail-compatibility">${profile.agent ? `Ficha atual: ${esc(profile.agent.name)} · ${trail.className === profile.className ? 'classe compatível' : 'classe incompatível'} · ${trail.unlockedAbilities} habilidade(s) disponível(is).` : `Personagem novo: verifique ${esc(trail.requirements || 'os requisitos cadastrados')} antes de aplicar.`}</p><div class="trail-actions"><button class="outline-button compare-trail" type="button" data-trail-id="${esc(trail.id)}">${comparedTrailIds.includes(String(trail.id)) ? 'REMOVER DA COMPARAÇÃO' : 'COMPARAR'}</button><button class="primary-button apply-trail" type="button" data-trail-id="${esc(trail.id)}" ${profile.agent ? '' : 'disabled title="Selecione uma ficha para aplicar"'}>APLICAR À FICHA</button></div></article>`;
  }).join('')}</div>`;
}
function renderComparison() {
  const section = $('#trailComparison'); const trails = comparedTrailIds.map(findTrailById).filter(Boolean);
  section.hidden = !trails.length;
  if (!trails.length) return;
  const rows = [
    ['Classe', trail => trail.className], ['NEX mínimo', trail => `${trail.minNex}%`], ['Complexidade', trail => trail.complexity],
    ['Estilos', trail => (trail.styles || []).join(', ') || '—'], ['Características', trail => trail.characteristics || '—'], ['Pontos fortes', trail => trail.strengths || '—'],
    ['Limitações', trail => trail.limitations || '—'], ['Requisitos', trail => trail.requirements || '—'],
    ['Habilidades', trail => (trail.abilities || []).map(ability => `${ability.nex}% ${ability.name}`).join(' · ') || '—'],
    ['Sinergias', trail => serializeSynergies(trail.synergies).replace(/\n/g, ' · ') || '—']
  ];
  section.innerHTML = `<div class="trail-results-head"><div><p class="section-label">COMPARADOR</p><h2>Trilhas lado a lado</h2></div><button class="text-button" type="button" id="clearTrailComparison">LIMPAR COMPARAÇÃO</button></div><div class="trail-comparison-table" style="--comparisons:${trails.length}"><div class="comparison-row comparison-head"><b>CRITÉRIO</b>${trails.map(trail => `<b>${esc(trail.name)} <button type="button" class="remove-compare" data-trail-id="${esc(trail.id)}">×</button></b>`).join('')}</div>${rows.map(([label, value]) => `<div class="comparison-row"><strong>${label}</strong>${trails.map(trail => `<span>${esc(value(trail))}</span>`).join('')}</div>`).join('')}</div>`;
}
function renderTrailCatalogList() {
  const section = $('#trailCatalogList');
  if (!trailCatalog.length) { section.innerHTML = ''; return; }
  section.innerHTML = `<div class="trail-results-head"><div><p class="section-label">CATÁLOGO DA MESA</p><h2>Registros cadastrados</h2></div><p>Edite os dados quando a fonte ou a versão da campanha mudar.</p></div><div class="catalog-list-grid">${trailCatalog.map(trail => `<article><div class="trail-image">${trailImage(trail)}</div><div><b>${esc(trail.name)}</b><span>${esc(trail.className)} · NEX ${trail.minNex}+ · ${trail.confirmed ? 'conferido' : 'conferir'}</span></div><button class="text-button edit-trail" type="button" data-trail-id="${esc(trail.id)}">EDITAR</button></article>`).join('')}</div>`;
}
function renderTrailModule(results = null) {
  updateTrailCatalogStatus(); renderTrailAgentOptions(); renderBuilderTrailOptions(); renderTrailCatalogList();
  if (results && latestTrailProfile) renderTrailResults(results, latestTrailProfile);
}
async function loadTrailCatalog() {
  if (!data.configured) { trailCatalog = safeLocalTrailCatalog(); renderTrailModule(); return; }
  try {
    const [catalogResult, assignmentResult, attributesResult] = await Promise.all([data.list('trail_catalog', { order: 'name', ascending: true }), data.list('agent_trails'), data.list('agent_attributes')]);
    if (catalogResult.error) throw catalogResult.error;
    trailCatalog = (catalogResult.data || []).map(normalizeRemoteTrail);
    trailAssignments = new Map((assignmentResult.data || []).map(item => [String(item.agent_id), item]));
    const attributesByAgent = new Map((attributesResult.data || []).map(item => [String(item.agent_id), item.attributes || {}]));
    agents.forEach(agent => { const assignment = trailAssignments.get(String(agent.id)); const trail = findTrailById(assignment?.trail_id); agent.attributes = attributesByAgent.get(String(agent.id)) || agent.attributes; if (trail) { agent.trail = trail.name; agent.trailId = trail.id; } });
    renderTrailModule();
  } catch (error) { console.error(error); toast('Não foi possível carregar o catálogo de trilhas.'); }
}
async function saveTrail(trail) {
  const existingIndex = trailCatalog.findIndex(item => String(item.id) === String(trail.id));
  if (!data.configured) { if (existingIndex >= 0) trailCatalog.splice(existingIndex, 1, trail); else trailCatalog.push(trail); persistLocalTrailCatalog(); renderTrailModule(); return true; }
  const result = existingIndex >= 0 ? await data.update('trail_catalog', toRemoteTrail(trail), { id: trail.id }) : await data.insert('trail_catalog', toRemoteTrail(trail));
  if (result?.error) { toast(`Não foi possível salvar a trilha: ${result.error.message}`); return false; }
  const stored = normalizeRemoteTrail(result.data); if (existingIndex >= 0) trailCatalog.splice(existingIndex, 1, stored); else trailCatalog.push(stored); renderTrailModule(); return true;
}
function setProfileFromAgent() {
  const agent = agents.find(item => String(item.id) === $('#trailAgent').value);
  if (!agent) return;
  $('#trailClass').value = classFromAgent(agent);
  $('#trailNex').value = numericNex(agent.nex);
}
function recalculateTrailDependentData(agent, trail) {
  const nex = numericNex(agent.nex);
  agent.trail = trail.name; agent.trailId = trail.id;
  agent.trailState = { minNex: trail.minNex, activeAbilities: (trail.abilities || []).filter(ability => Number(ability.nex) <= nex), appliedAt: new Date().toISOString() };
  agent.notes = `${String(agent.notes || '').replace(/\s*Trilha confirmada:[^.]+\./g, '').trim()} Trilha confirmada: ${trail.name}.`.trim();
}
async function applyTrailToAgent(trailId) {
  const trail = findTrailById(trailId); const profile = latestTrailProfile; const agent = profile?.agent;
  if (!trail || !agent) return toast('Selecione uma ficha antes de aplicar uma trilha.');
  if (trail.className !== profile.className || Number(trail.minNex) > Number(profile.nex)) return toast('A trilha não atende à classe ou ao NEX da ficha.');
  if (!window.confirm(`Aplicar ${trail.name} à ficha de ${agent.name}? As habilidades disponíveis serão recalculadas usando os dados cadastrados. Nada será alterado sem esta confirmação.`)) return;
  recalculateTrailDependentData(agent, trail);
  if (data.configured) {
    const result = await data.upsert('agent_trails', { agent_id: agent.id, trail_id: trail.id, application_snapshot: { nex: profile.nex, active_abilities: agent.trailState.activeAbilities, applied_at: agent.trailState.appliedAt } });
    if (result?.error) { toast(`A trilha foi calculada localmente, mas não pôde ser salva: ${result.error.message}`); return; }
  }
  renderRoster(); renderTrailResults(TrailRecommender.recommend(trailCatalog, profile), profile); toast(`Trilha ${trail.name} aplicada após confirmação.`);
}
function bindTrailModule() {
  $('[data-view="trilhas"]').onclick = () => showView('trilhas');
  const fillCatalogForm = trail => { const set = (id, value = '') => { $(`#${id}`).value = value; }; set('catalogTrailName', trail?.name); set('catalogTrailClass', trail?.className || 'Combatente'); set('catalogTrailNex', trail?.minNex ?? 5); set('catalogTrailComplexity', trail?.complexity || 'intermediaria'); set('catalogTrailDescription', trail?.description); set('catalogTrailCharacteristics', trail?.characteristics); set('catalogTrailStyles', (trail?.styles || []).join(', ')); set('catalogTrailRequirements', trail?.requirements); set('catalogTrailStrengths', trail?.strengths); set('catalogTrailLimitations', trail?.limitations); set('catalogTrailAbilities', (trail?.abilities || []).map(ability => `${ability.nex} | ${ability.name} | ${ability.description || ''}`).join('\n')); set('catalogTrailSynergies', serializeSynergies(trail?.synergies)); set('catalogTrailCombos', (trail?.combos || []).join('\n')); set('catalogTrailStrategies', (trail?.strategies || []).join('\n')); set('catalogTrailImage', trail?.imageUrl); set('catalogTrailSource', trail?.source); $('#catalogTrailConfirmed').checked = Boolean(trail?.confirmed); const metricIds = {offense:'metricOffense',defense:'metricDefense',support:'metricSupport',control:'metricControl',ritual:'metricRitual',pe:'metricPe',versatility:'metricVersatility',synergy:'metricSynergy',balance:'metricBalance'}; Object.entries(metricIds).forEach(([key, id]) => set(id, trail?.metrics?.[key] ?? (key === 'ritual' ? 0 : 2))); };
  const openCatalog = id => { if (data.configured && !isMaster()) return toast('Apenas a mestra pode atualizar o catálogo compartilhado.'); editingTrailId = id || null; fillCatalogForm(id ? findTrailById(id) : null); $('#trailCatalogModal h2').textContent = id ? 'Editar trilha' : 'Cadastrar trilha'; $('#trailCatalogModal').showModal(); };
  $('#openTrailCatalog').onclick = openCatalog; $('#openTrailCatalogAside').onclick = openCatalog;
  $('#trailAgent').onchange = setProfileFromAgent;
  $('#trailProfileForm').onsubmit = event => { event.preventDefault(); latestTrailProfile = profileFromForm(); const results = TrailRecommender.recommend(trailCatalog, latestTrailProfile); renderTrailResults(results, latestTrailProfile); renderComparison(); };
  $('#trailCatalogForm').onsubmit = async event => {
    event.preventDefault();
    const get = id => $(`#${id}`).value.trim(); const number = id => Math.max(0, Math.min(5, Number($(`#${id}`).value) || 0));
    const trail = { id: editingTrailId || `local-${Date.now()}`, name: get('catalogTrailName'), className: get('catalogTrailClass'), description: get('catalogTrailDescription'), characteristics: get('catalogTrailCharacteristics'), minNex: Math.max(0, Math.min(99, Number(get('catalogTrailNex')) || 0)), complexity: get('catalogTrailComplexity'), styles: listify(get('catalogTrailStyles')), requirements: get('catalogTrailRequirements'), strengths: get('catalogTrailStrengths'), limitations: get('catalogTrailLimitations'), abilities: parseAbilities(get('catalogTrailAbilities')), synergies: parseSynergies(get('catalogTrailSynergies')), combos: String(get('catalogTrailCombos')).split('\n').map(item => item.trim()).filter(Boolean), strategies: String(get('catalogTrailStrategies')).split('\n').map(item => item.trim()).filter(Boolean), imageUrl: validImageUrl(get('catalogTrailImage')), source: get('catalogTrailSource'), confirmed: $('#catalogTrailConfirmed').checked, metrics: { offense:number('metricOffense'), defense:number('metricDefense'), support:number('metricSupport'), control:number('metricControl'), ritual:number('metricRitual'), pe:number('metricPe'), versatility:number('metricVersatility'), synergy:number('metricSynergy'), balance:number('metricBalance') } };
    if (!trail.name || !trail.description || !trail.styles.length) return toast('Informe nome, descrição e ao menos um estilo recomendado.');
    if (await saveTrail(trail)) { $('#trailCatalogModal').close(); event.target.reset(); $('#catalogTrailNex').value = 5; editingTrailId = null; toast('Trilha salva no catálogo.'); }
  };
  $('#trailResults').onclick = event => { const open = event.target.closest('[data-open-trail-catalog]'); if (open) return openCatalog(); const compare = event.target.closest('.compare-trail'); if (compare) { const id = String(compare.dataset.trailId); if (comparedTrailIds.includes(id)) comparedTrailIds = comparedTrailIds.filter(item => item !== id); else if (comparedTrailIds.length < 3) comparedTrailIds = [...comparedTrailIds, id]; else toast('Compare no máximo três trilhas.'); const results = latestTrailProfile ? TrailRecommender.recommend(trailCatalog, latestTrailProfile) : []; renderTrailResults(results, latestTrailProfile); renderComparison(); } const apply = event.target.closest('.apply-trail'); if (apply) applyTrailToAgent(apply.dataset.trailId); };
  $('#trailComparison').onclick = event => { const remove = event.target.closest('.remove-compare'); if (remove) { comparedTrailIds = comparedTrailIds.filter(id => id !== String(remove.dataset.trailId)); renderComparison(); } if (event.target.id === 'clearTrailComparison') { comparedTrailIds = []; renderComparison(); } };
  $('#trailCatalogList').onclick = event => { const edit = event.target.closest('.edit-trail'); if (edit) openCatalog(edit.dataset.trailId); };
  $('#builderClass').addEventListener('change', renderBuilderTrailOptions); $('#builderNex').addEventListener('input', renderBuilderTrailOptions);
}

const renderRosterBeforeTrailModule = renderRoster;
renderRoster = function renderRosterWithTrailModule() { renderRosterBeforeTrailModule(); if ($('#trailAgent')) renderTrailAgentOptions(); };
bindTrailModule();
renderTrailModule();
loadTrailCatalog();

/* Resultado de rolagem: total e dados individuais recebem a mesma leitura visual do terminal. */
function renderDiceOutcome(){const sides=Number($('#dieType').value),count=Math.max(1,Math.min(20,Number($('#diceAmount').value)||1)),bonus=Math.max(-99,Math.min(99,Number($('#diceBonus').value)||0)),rolls=Array.from({length:count},()=>Math.floor(Math.random()*sides)+1),total=rolls.reduce((sum,roll)=>sum+roll,0)+bonus,showAll=$('#showIndividualDice').checked;$('#diceDisplay').classList.remove('rolling');void $('#diceDisplay').offsetWidth;$('#diceDisplay').classList.add('rolling');$('#diceDisplay strong').textContent=total;$('#diceDisplay small').textContent=`TOTAL · ${count}D${sides}${bonus?` ${bonus>0?'+':'−'} ${Math.abs(bonus)}`:''}`;$('#diceDetails').innerHTML=`<div class="dice-outcome"><div class="dice-outcome-head"><span>RESULTADO DA ROLAGEM</span><strong>${count}d${sides}${bonus?` ${bonus>0?'+':'−'} ${Math.abs(bonus)}`:''}</strong><b>TOTAL <em>${total}</em></b></div>${showAll?`<div class="dice-roll-list">${rolls.map((roll,index)=>`<span class="dice-roll ${roll===sides?'critical':''} ${roll===1?'failure':''}"><small>D${sides} · ${String(index+1).padStart(2,'0')}</small><b>${roll}</b></span>`).join('')}</div>`:'<p class="dice-hidden-note">Valores individuais ocultos por protocolo. Total confirmado pelo terminal.</p>'}</div>`}
$('#rollDice').onclick=renderDiceOutcome;

/* Central de Missões — convocações persistidas por RPC e renderização institucional. */
let missionCalls = [];
let missionFilter = 'aberta';
let missionEditId = null;
let missionServerOffset = 0;
let missionClock = null;
let missionRealtimeBound = false;
const canOperateMissions = () => !data.configured || ['mestra','conselheiro'].includes(profile?.role);
const missionRiskLabel = value => ['','I · CONTROLADO','II · BAIXO','III · ELEVADO','IV · SEVERO','V · CRÍTICO'][Number(value)] || 'NÍVEL NÃO DEFINIDO';
const missionStatusLabel = status => ({aberta:'INSCRIÇÕES ABERTAS',encerrada:'INSCRIÇÕES ENCERRADAS',sorteada:'SORTEIO REALIZADO',andamento:'EM ANDAMENTO',concluida:'CONCLUÍDA',cancelada:'CANCELADA',arquivada:'ARQUIVADA'})[status] || String(status || 'preparacao').toUpperCase();
const localCallFromMission = mission => ({
  mission_id: mission.id, name: mission.name, description: mission.description, location: 'Local sob autorização', element: String(mission.type || 'Energia').toLowerCase(), threat_level: 3, nex_required: Number(mission.nex) || 0,
  starts_at: mission.startsAt || new Date(Date.now() + 7 * 864e5).toISOString(), call_status: mission.call_status || 'aberta', capacity: mission.capacity || 4,
  registration_opens_at: new Date().toISOString(), registration_closes_at: mission.registration_closes_at || new Date(Date.now() + 6 * 864e5).toISOString(),
  requirements: mission.requirements || '', additional_information: mission.additional_information || '', attachment_path: null,
  counselor_id: mission.counselor_id || '', counselor_name: mission.counselor_name || 'Diretoria IECP', counselor_title: mission.counselor_title || 'Conselho operacional', counselor_element: mission.element || 'energia', counselor_visual: mission.counselor_visual || {}, registered_count: mission.registered_count || 0,
  my_registration_status: mission.my_registration_status || null, server_now: new Date().toISOString()
});
function missionNow(){ return new Date(Date.now() + missionServerOffset); }
function missionRemaining(call){ return Math.max(0, new Date(call.registration_closes_at).getTime() - missionNow().getTime()); }
function missionCountdown(call){ const total = missionRemaining(call); const parts = [Math.floor(total / 864e5), Math.floor(total / 36e5) % 24, Math.floor(total / 6e4) % 60, Math.floor(total / 1e3) % 60]; return total ? parts.map((n,i) => `${String(n).padStart(2,'0')}${['D','H','M','S'][i]}`).join(' ') : '00D 00H 00M 00S'; }
function missionCanRegister(call){ return call.call_status === 'aberta' && missionRemaining(call) > 0 && !call.my_registration_status; }
function missionTheme(call){ return String(call.counselor_element || call.element || 'energia').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
function missionIdentityStyle(call){ const identity=call.counselor_visual || {}; const hex=value=>/^#[0-9a-f]{6}$/i.test(value || '') ? value : ''; const primary=hex(identity.primary), secondary=hex(identity.secondary); return (primary || secondary) ? ` style="${primary ? `--mission-primary:${primary};` : ''}${secondary ? `--mission-secondary:${secondary};` : ''}"` : ''; }
function missionCard(call){ const status = call.my_registration_status; const exceeded = Number(call.registered_count) > Number(call.capacity); const manager = canOperateMissions(); return `<article class="mission-command-card counselor-${esc(missionTheme(call))}"${missionIdentityStyle(call)} data-mission-card="${esc(call.mission_id)}"><header><span class="mission-classification">${esc(missionRiskLabel(call.threat_level))}</span><span class="mission-status status-${esc(call.call_status)}">${esc(missionStatusLabel(call.call_status))}</span></header><div class="mission-transmission"><small>TRANSMISSÃO · ${esc(call.counselor_title || 'CONSELHO')}</small><b>${esc(call.counselor_name || 'IECP')}</b></div><h3>${esc(call.name)}</h3><p>${esc(call.description)}</p><dl><div><dt>OPERAÇÃO</dt><dd>${esc(call.location || 'Local classificado')}</dd></div><div><dt>INÍCIO</dt><dd>${esc(formatDate(call.starts_at))}</dd></div><div><dt>EFETIVO</dt><dd>${esc(call.registered_count)}/${esc(call.capacity)} inscritos · NEX ${esc(call.nex_required)}%</dd></div></dl>${exceeded && manager ? '<p class="mission-overflow">VAGAS EXCEDIDAS · AUTORIZE O SORTEIO ANTECIPADO</p>' : ''}${call.call_status === 'aberta' ? `<div class="mission-countdown"><span>ENCERRAMENTO PELO NÚCLEO</span><strong data-mission-countdown="${esc(call.mission_id)}">${missionCountdown(call)}</strong></div>` : ''}${status ? `<div class="mission-personal-result ${esc(status)}">${status === 'selecionado' ? '[ACESSO AUTORIZADO] AGENTE SELECIONADO' : status === 'nao_selecionado' ? '[SELEÇÃO FINALIZADA] NÃO SELECIONADO' : status === 'inscrito' ? 'INSCRIÇÃO CONFIRMADA · AGUARDANDO SORTEIO' : `STATUS · ${esc(status).toUpperCase()}`}</div>` : ''}<footer><button class="outline-button mission-detail" data-mission-id="${esc(call.mission_id)}">VER COMUNICADO →</button>${missionCanRegister(call) ? '<button class="primary-button mission-register" data-mission-id="' + esc(call.mission_id) + '">INSCREVER-SE</button>' : ''}${status === 'inscrito' && call.call_status === 'aberta' ? '<button class="text-button mission-cancel-registration" data-mission-id="' + esc(call.mission_id) + '">CANCELAR INSCRIÇÃO</button>' : ''}${manager ? `<button class="text-button mission-edit" data-mission-id="${esc(call.mission_id)}">EDITAR</button>${(exceeded || Number(call.registered_count) <= Number(call.capacity)) && call.call_status === 'aberta' ? `<button class="text-button mission-draw" data-mission-id="${esc(call.mission_id)}">SORTEAR AGORA</button>` : ''}` : ''}</footer></article>`; }
function renderMyMissions(){ const container = $('#myMissions'); if (!container) return; const own = missionCalls.filter(call => call.my_registration_status); container.hidden = !own.length; if (!own.length) return; container.innerHTML = `<div><p class="section-label">MINHAS MISSÕES</p><h2>Seu histórico operacional</h2></div><div>${own.map(call => `<span class="my-mission-chip ${esc(call.my_registration_status)}">${esc(call.name)} · ${esc(missionStatusLabel(call.my_registration_status === 'inscrito' ? 'aberta' : call.my_registration_status))}</span>`).join('')}</div>`; }
function renderMissionCalls(){ const board = $('#missionBoard'); if (!board) return; const filtered = missionFilter === 'sorteada' ? missionCalls.filter(call => call.call_status === 'sorteada') : missionCalls.filter(call => call.call_status === missionFilter); board.innerHTML = filtered.map(missionCard).join('') || `<div class="mission-empty"><span>◈</span><h2>Nenhuma operação neste canal</h2><p>O núcleo não possui comunicados nesta classificação no momento.</p></div>`; renderMyMissions(); $('#missionCount').textContent = String(missionCalls.length).padStart(2,'0'); $('#activeKpi').textContent = String(missionCalls.filter(call => ['aberta','andamento'].includes(call.call_status)).length).padStart(2,'0'); }
function refreshMissionCountdowns(){ missionCalls.forEach(call => { const el = document.querySelector(`[data-mission-countdown="${CSS.escape(String(call.mission_id))}"]`); if (el) el.textContent = missionCountdown(call); }); }
function fillCounselorOptions(){ const select = $('#mCounselor'); if (!select) return; const current = select.value; select.innerHTML = '<option value="">Selecione a identidade responsável</option>' + council.map(member => `<option value="${esc(member.id)}">${esc(member.name)} · ${esc(member.title || member.element)}</option>`).join(''); if ([...select.options].some(option => option.value === current)) select.value = current; }
async function loadMissionCalls(){ if (!data.configured) { missionCalls = missions.map(localCallFromMission); fillCounselorOptions(); renderMissionCalls(); return; } const response = await data.rpc('get_mission_call_summaries'); if (response?.error) { console.error(response.error); toast(`Não foi possível carregar as convocações: ${response.error.message}`); return; } missionCalls = response.data || []; const reference = missionCalls[0]?.server_now; if (reference) missionServerOffset = new Date(reference).getTime() - Date.now(); fillCounselorOptions(); renderMissionCalls(); if (!missionRealtimeBound) { missionRealtimeBound = true; ['mission_calls','mission_registrations','mission_draws','mission_notifications'].forEach(table => data.subscribe(table, () => loadMissionCalls())); } }
function missionFormData(){ const startsAt = `${$('#mDate').value}T${$('#mTime').value}:00`; return { p_name:$('#mName').value.trim(), p_description:$('#mDescription').value.trim(), p_location:$('#mLocation').value.trim(), p_element:$('#mPriority').value, p_threat_level:Number($('#mRisk').value), p_nex_required:Number($('#mNex').value), p_starts_at:new Date(startsAt).toISOString(), p_capacity:Number($('#mSlots').value), p_counselor_id:$('#mCounselor').value, p_requirements:$('#mRequirements').value.trim(), p_additional_information:$('#mAdditional').value.trim(), p_attachment_path:null }; }
function previewMission(){ const draft = missionFormData(); const preview = $('#missionPreview'); preview.hidden = false; preview.className = `mission-preview counselor-${esc(String(draft.p_element).toLowerCase())}`; preview.innerHTML = `<small>PRÉVIA DO COMUNICADO · TRANSMISSÃO OFICIAL</small><h3>${esc(draft.p_name || 'OPERAÇÃO SEM IDENTIFICAÇÃO')}</h3><p>${esc(draft.p_description || 'A descrição da operação aparecerá aqui.')}</p><span>${esc(draft.p_location || 'Local classificado')} · ${esc(draft.p_capacity || 0)} vagas · ${esc(missionRiskLabel(draft.p_threat_level))}</span>`; }
async function uploadMissionAttachment(){ const file = $('#mAttachment').files[0]; if (!file || !data.configured) return null; const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g,'_'); const path = `mission-calls/${crypto.randomUUID()}-${safeName}`; const result = await data.upload('iecp-private', path, file); if (result?.error) throw result.error; return path; }
async function saveMissionCall(event){ event.preventDefault(); if (!canOperateMissions()) return toast('Apenas conselheiros e mestra podem publicar convocações.'); let params; try { params = missionFormData(); if (!params.p_counselor_id) return toast('Selecione o conselheiro responsável.'); params.p_attachment_path = await uploadMissionAttachment(); const rpc = missionEditId ? 'update_mission_call' : 'create_mission_call'; if (missionEditId) params.p_mission_id = missionEditId; const result = await data.rpc(rpc, params); if (result?.error) throw result.error; $('#missionModal').close(); event.target.reset(); missionEditId = null; $('#missionPreview').hidden = true; await loadMissionCalls(); toast(rpc === 'create_mission_call' ? 'Convocação publicada; inscrições abertas pelo relógio do núcleo.' : 'Missão atualizada e participantes notificados.'); } catch (error) { console.error(error); toast(`Não foi possível salvar a missão: ${error.message || error}`); } }
function openMissionEditor(id = null){ if (!canOperateMissions()) return toast('Apenas conselheiros e mestra podem criar ou editar missões.'); missionEditId = id; const call = missionCalls.find(item => String(item.mission_id) === String(id)); $('#missionForm').reset(); fillCounselorOptions(); $('#missionPreview').hidden = true; $('#missionModal h2').textContent = call ? 'Editar missão' : 'Registrar nova missão'; if (call) { $('#mName').value=call.name; $('#mDescription').value=call.description; $('#mLocation').value=call.location || ''; $('#mCounselor').value=call.counselor_id || ''; $('#mDate').value=new Date(call.starts_at).toISOString().slice(0,10); $('#mTime').value=new Date(call.starts_at).toTimeString().slice(0,5); $('#mSlots').value=call.capacity; $('#mRisk').value=call.threat_level; $('#mNex').value=call.nex_required; $('#mPriority').value=(call.element || 'energia').replace(/^./, char => char.toUpperCase()); $('#mRequirements').value=call.requirements || ''; $('#mAdditional').value=call.additional_information || ''; } $('#missionModal').showModal(); }
async function registerForMission(id){ try { if (!data.configured) { const call = missionCalls.find(item => item.mission_id === id); call.my_registration_status='inscrito'; call.registered_count++; renderMissionCalls(); return toast('Demonstração: inscrição mantida apenas nesta sessão.'); } const result = await data.rpc('register_for_mission',{p_mission_id:id}); if (result?.error) throw result.error; await loadMissionCalls(); toast('Inscrição confirmada pelo núcleo.'); } catch(error) { toast(error.message || 'Não foi possível registrar a inscrição.'); } }
async function cancelMissionRegistration(id){ try { if (!data.configured) { const call=missionCalls.find(item=>item.mission_id===id); call.my_registration_status=null; call.registered_count=Math.max(0,call.registered_count-1); renderMissionCalls(); return toast('Demonstração: inscrição cancelada nesta sessão.'); } const result=await data.rpc('cancel_my_mission_registration',{p_mission_id:id}); if(result?.error)throw result.error; await loadMissionCalls(); toast('Inscrição cancelada.'); } catch(error){ toast(error.message || 'Não foi possível cancelar.'); } }
async function drawMissionNow(id){ if (!window.confirm('Encerrar as inscrições e realizar o sorteio agora? Esta ação não pode ser repetida.')) return; try { const result = await data.rpc('draw_mission',{p_mission_id:id,p_reason:'antecipado'}); if(result?.error)throw result.error; await loadMissionCalls(); toast('Sorteio registrado pelo núcleo e participantes notificados.'); } catch(error){ toast(error.message || 'Não foi possível realizar o sorteio.'); } }
async function changeMissionStatus(id,status){ if (!window.confirm(`Confirmar alteração para ${missionStatusLabel(status)}?`)) return; const result = await data.rpc('set_mission_call_status',{p_mission_id:id,p_status:status}); if(result?.error)return toast(result.error.message); await loadMissionCalls(); toast('Status da missão atualizado.'); }
function openMissionDetail(id){ const call = missionCalls.find(item => String(item.mission_id) === String(id)); if (!call) return; const manager = canOperateMissions(); const own = call.my_registration_status; $('#missionDetailContent').innerHTML = `<div class="mission-detail-head counselor-${esc(missionTheme(call))}"${missionIdentityStyle(call)}><button class="close-modal" value="cancel">×</button><small>COMUNICADO OFICIAL · ${esc(call.counselor_title || 'CONSELHO')}</small><h2>${esc(call.name)}</h2><p>Transmitido por ${esc(call.counselor_name || 'IECP')}</p></div><div class="mission-detail-body"><p class="mission-detail-status">${esc(missionStatusLabel(call.call_status))}</p><p>${esc(call.description)}</p><dl><div><dt>LOCAL</dt><dd>${esc(call.location || 'Classificado')}</dd></div><div><dt>DATA / HORA</dt><dd>${esc(formatDate(call.starts_at))}</dd></div><div><dt>CLASSIFICAÇÃO</dt><dd>${esc(missionRiskLabel(call.threat_level))}</dd></div><div><dt>VAGAS</dt><dd>${esc(call.capacity)} · ${esc(call.registered_count)} inscritos</dd></div></dl>${call.requirements ? `<section><b>REQUISITOS</b><p>${esc(call.requirements)}</p></section>` : ''}${call.additional_information ? `<section><b>INFORMAÇÕES ADICIONAIS</b><p>${esc(call.additional_information)}</p></section>` : ''}${call.attachment_path ? '<p class="mission-attachment">ANEXO PROTEGIDO · disponível aos selecionados e responsáveis.</p>' : ''}${own === 'selecionado' ? '<div class="immersive-result positive"><b>[ACESSO AUTORIZADO]</b><strong>AGENTE SELECIONADO.</strong><span>Sua participação na operação foi confirmada. Aguarde novas instruções do IECP.</span></div>' : own === 'nao_selecionado' ? '<div class="immersive-result negative"><b>[SELEÇÃO FINALIZADA]</b><strong>AGENTE NÃO SELECIONADO.</strong><span>Agradecemos sua disponibilidade. Novas operações serão disponibilizadas em breve.</span></div>' : ''}<footer>${missionCanRegister(call) ? `<button class="primary-button mission-register" data-mission-id="${esc(call.mission_id)}">INSCREVER-SE</button>` : ''}${manager ? `<button class="outline-button mission-edit" data-mission-id="${esc(call.mission_id)}">EDITAR</button><button class="text-button mission-status-action" data-status="cancelada" data-mission-id="${esc(call.mission_id)}">CANCELAR</button>${call.call_status === 'sorteada' ? `<button class="text-button mission-status-action" data-status="andamento" data-mission-id="${esc(call.mission_id)}">INICIAR OPERAÇÃO</button>` : ''}${call.call_status === 'andamento' ? `<button class="text-button mission-status-action" data-status="concluida" data-mission-id="${esc(call.mission_id)}">ENCERRAR OPERAÇÃO</button>` : ''}${['cancelada','concluida'].includes(call.call_status) ? `<button class="text-button mission-status-action" data-status="arquivada" data-mission-id="${esc(call.mission_id)}">ARQUIVAR</button>` : ''}` : ''}</footer></div>`; $('#missionDetailModal').showModal(); }
async function loadMissionNotifications(){ const list = $('#notificationsList'); if (!data.configured) { list.innerHTML='<p class="record-empty">No modo demonstração, notificações não são persistidas.</p>'; return; } const result=await data.list('mission_notifications',{order:'created_at'}); if(result?.error)return toast('Não foi possível carregar notificações.'); const notes=result.data || []; list.innerHTML=notes.map(note=>`<article class="${note.read_at?'read':''}"><b>${esc(note.title)}</b><p>${esc(note.body)}</p><small>${esc(formatDate(note.created_at))}</small></article>`).join('') || '<p class="record-empty">Nenhuma notificação para este perfil.</p>'; const unread=notes.filter(note=>!note.read_at); await Promise.all(unread.map(note=>data.update('mission_notifications',{read_at:new Date().toISOString()},{id:note.id}))); }

const loadRemoteBeforeMissionCalls = loadRemote;
loadRemote = async function loadRemoteWithMissionCalls(){ await loadRemoteBeforeMissionCalls(); await loadMissionCalls(); };
renderMissions = function renderMissionSummary(){ if (!missionCalls.length) missionCalls = missions.map(localCallFromMission); const summary = missionCalls.slice(0,3); $('#missionList').innerHTML = summary.map(call => `<div class="mission-row"><span class="element-dot ${esc(color[(call.element||'energia').replace(/^./,c=>c.toUpperCase())] || 'Energy')}"></span><div class="mission-info"><h3>${esc(call.name)}</h3><p>${esc(formatDate(call.starts_at))} · ${esc(missionStatusLabel(call.call_status))}</p></div><div class="mission-meta"><span>${esc(call.registered_count)}/${esc(call.capacity)} inscritos</span><b class="tag">${esc(missionRiskLabel(call.threat_level))}</b></div></div>`).join(''); renderMissionCalls(); };
document.addEventListener('click', event => { const detail=event.target.closest('.mission-detail'), register=event.target.closest('.mission-register'), cancel=event.target.closest('.mission-cancel-registration'), draw=event.target.closest('.mission-draw'), edit=event.target.closest('.mission-edit'), action=event.target.closest('.mission-status-action'); if(detail)openMissionDetail(detail.dataset.missionId); if(register)registerForMission(register.dataset.missionId); if(cancel)cancelMissionRegistration(cancel.dataset.missionId); if(draw)drawMissionNow(draw.dataset.missionId); if(edit)openMissionEditor(edit.dataset.missionId); if(action)changeMissionStatus(action.dataset.missionId,action.dataset.status); });
$('#missionTabs').onclick = event => { const button=event.target.closest('[data-mission-filter]'); if(!button)return; missionFilter=button.dataset.missionFilter; $$('#missionTabs button').forEach(item=>item.classList.toggle('active',item===button)); renderMissionCalls(); };
$('#openMission').onclick = () => openMissionEditor(); $('#openMission2').onclick = () => openMissionEditor(); $('#missionForm').onsubmit = saveMissionCall; $('#previewMission').onclick = previewMission; $('#openNotifications').onclick = async () => { await loadMissionNotifications(); $('#notificationsModal').showModal(); };
missionClock = setInterval(refreshMissionCountdowns, 1000);
