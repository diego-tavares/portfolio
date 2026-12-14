import { animate, hover, inView, stagger } from "motion";

const projects = window.portfolioData.projects;
document.documentElement.classList.add("motion-ready");

const personRows = [
  {name:"Pessoa 01", initials:"P1", cpf:"000.000.000-00", role:"Analista", salary:"R$ 0,00", cost:"Centro 001", date:"01/01/2025", docs:["✓","✓","!","✓","✓"]},
  {name:"Pessoa 02", initials:"P2", cpf:"111.111.111-11", role:"Assistente", salary:"R$ 0,00", cost:"Centro 002", date:"01/02/2025", docs:["✓","!","✓","✓","✓"]},
  {name:"Pessoa 03", initials:"P3", cpf:"222.222.222-22", role:"Coordenador(a)", salary:"R$ 0,00", cost:"Centro 003", date:"01/03/2025", docs:["✓","✓","✓","!","✓"]},
];
const assetRows = [
  {id:"AT-0001", type:"Notebook", model:"Notebook modelo A", serial:"DEMO-0001", owner:"Pessoa 01", status:"Em uso", place:"Unidade A"},
  {id:"AT-0002", type:"Monitor", model:"Monitor modelo B", serial:"DEMO-0002", owner:"Pessoa 02", status:"Em uso", place:"Unidade A"},
  {id:"AT-0003", type:"Notebook", model:"Notebook modelo C", serial:"DEMO-0003", owner:"—", status:"Em estoque", place:"Estoque"},
  {id:"AT-0004", type:"Celular", model:"Celular modelo D", serial:"DEMO-0004", owner:"Pessoa 03", status:"Em manutenção", place:"Unidade B"},
];
const jobRows = [
  {title:"Analista", team:"Projeto Exemplo A", place:"Unidade A · Híbrido", owner:"Pessoa 01", age:"há 2 dias"},
  {title:"Técnico(a)", team:"Projeto Exemplo B", place:"Unidade B · Presencial", owner:"Pessoa 02", age:"há 4 dias"},
  {title:"Assistente", team:"Equipe Central", place:"Unidade A · Híbrido", owner:"Pessoa 03", age:"há 1 dia"},
  {title:"Coordenador(a)", team:"Projeto Exemplo C", place:"Remoto · Brasil", owner:"Pessoa 04", age:"há 3 dias"},
];

const icons = ["◫","▤","◷","◈","▣","⌘","↗"];
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const kpi = (label,value,hint,tone="") => `<div class="app-kpi"><small>${label}</small><b>${value}</b><span class="${tone}">${hint}</span></div>`;
const avatar = (initials="CT") => `<span class="app-avatar">${initials}</span>`;
const badge = (text,tone="") => `<span class="app-state ${tone}">${text}</span>`;
const pageHead = (overline,title,subtitle,button="") => `<div class="app-page-head"><div><small class="app-overline">${overline}</small><h2>${title}</h2><p>${subtitle}</p></div>${button?`<button class="app-btn" data-action="${/nova|novo|cadastrar|iniciar/i.test(button)?"new":"action"}">${button}</button>`:""}</div>`;
const sectionHead = (title,link="Ver tudo →") => `<div class="app-section-head"><h3>${title}</h3><span>${link}</span></div>`;
const appQueue = (id, detailed) => {
  const rows = [
    ["SC-0248 · Compra emergencial","Material de segurança para equipe de campo","R$ 1.860,00","Gestor · Alta · vence em 2h","Em aprovação"],
    ["SC-0247 · Prestação de contas","Deslocamento para Projeto Exemplo B","R$ 740,00","Financeiro · Normal · vence hoje","Em andamento"],
    ["SC-0245 · Benefício","Recarga de vale-transporte · maio","R$ 620,00","Benefícios · Normal · vence amanhã","Aprovada"],
  ];
  return rows.map((r,i)=>`<div class="app-queue-item" data-row data-search="${r.join(" ").toLowerCase()}" data-record="${i}"><div class="app-queue-main"><small>${r[0]}</small><strong>${r[1]}</strong><div class="app-queue-badges"><span>${r[3].split(" · ")[0]}</span><span>${r[3].split(" · ")[1]}</span><span>${r[3].split(" · ")[2]}</span><span>${r[4]}</span></div></div><span class="app-queue-value">${r[2]}</span><button class="app-btn" data-action="decide" data-record="${i}">${detailed?"Decidir":"Abrir"}</button></div>`).join("");
};

function screenSolicita(view,detailed){
  if(view==="Painel"||view==="Início"||view==="Dashboard") return `${pageHead("SOLICITAÇÕES / PAINEL","O que depende de você","Visão da fila demonstrativa · dados fictícios")}
    <div class="app-kpis">${kpi("SUA DECISÃO","03","Abrir a fila","tone-warn")}${kpi("SLA VENCIDO","02","Fora do prazo","tone-danger")}${kpi("VENCE EM 24H","04","Prazo curto","tone-warn")}${kpi("EMERGENCIAIS","05","Abertas agora","tone-danger")}</div>
    <section class="app-section-card queue-section">${sectionHead("⚖ &nbsp; Aguardando sua decisão · 4","Ver todas →")}${appQueue("solicita",detailed)}</section>
    <div class="app-dash-lower"><section class="app-section-card">${sectionHead("Triagem por prazo","3 solicitações abertas")}<div class="app-deadline-col"><div><span>Vencido</span><b>01</b></div><div><span>Vence hoje</span><b>02</b></div><div><span>Esta semana</span><b>04</b></div><div><span>Depois</span><b>08</b></div></div></section><section class="app-section-card">${sectionHead("Suas etapas em andamento","Ver solicitações →")}<div class="app-mini-row"><b>Conferência financeira</b><span>SC-0247 · SLA 8h</span>${badge("parada há 1 d","info")}</div><div class="app-mini-row"><b>Aprovação do gestor</b><span>SC-0238 · prazo hoje</span>${badge("vence hoje")}</div></section></div>`;
  return `${pageHead("MÓDULOS / SOLICITAÇÕES",view,"Acompanhe cada pedido, etapa e prazo.",view==="Solicitações"?"＋ Nova solicitação":"＋ Novo registro")}<div class="app-filterbar"><input class="app-input" data-search-input placeholder="⌕ &nbsp;Buscar por número, título ou solicitante" /><select class="app-select" data-status-filter><option value="">Todos os status</option><option>Em aprovação</option><option>Em andamento</option><option>Aprovada</option></select><button class="app-btn outline" data-action="filter">Filtros</button></div><section class="app-section-card">${sectionHead("Solicitações recentes","Exportar relatório ↓")}${appQueue("solicita",detailed)}</section>`;
}

function screenGdoc(view,detailed){
  if(view==="Início"||view==="Dashboard") return `${pageHead("CENÁRIO FICTÍCIO · DADOS DEMONSTRATIVOS","Bom dia, Diego.","Este é o panorama da plataforma. Acompanhe os indicadores e resolva as pendências pelos atalhos.")}
    <section class="app-gdoc-hero"><div class="app-home-search"><span>⌕</span><span>Buscar módulos, telas e funcionalidades…</span><kbd>Ctrl + K</kbd></div><div class="app-gdoc-shortcuts">${[["Lançar benefício","Benefícios"],["Tarefas Orby","Orby"],["Dashboard gDoc","gDoc"],["Solicitações","Solicitações"]].map(([a,b])=>`<button data-view-link="${b}">${a} →</button>`).join("")}</div></section>
    <section class="app-section-card">${sectionHead("Indicadores da operação","Números fictícios · dados de exemplo")}<div class="app-gdoc-metrics">${[["COLABORADORES ATIVOS","42","4 desligados · 2 afastados"],["CONFORMIDADE DOCUMENTAL","74%","156 documentos pendentes"],["PROCESSOS EM ABERTO","17","3 vencidos · 2 em risco"],["SLA CUMPRIDO","91%","68 processos com SLA medido"],["BENEFÍCIOS · PERÍODO","R$ 4,8 mil","Saldo acumulado: R$ 12.420,00"],["SOLICITAÇÕES PENDENTES","5","22 solicitações recebidas"]].map(([a,b,c],i)=>`<article><small>${a}</small><b>${b}</b><span>${c}</span><i><em style="width:${[62,74,84,91,48,32][i]}%"></em></i></article>`).join("")}</div></section>
    <div class="app-dash-lower"><section class="app-section-card">${sectionHead("Precisa da sua atenção","Ver pendências →")}<div class="app-alert-row"><i>!</i><span><b>Documentos aguardando conferência</b><small>Checklist demonstrativo de colaboradores</small></span>${badge("gDoc","info")}</div><div class="app-alert-row"><i>◷</i><span><b>Tarefas com prazo próximo</b><small>Processos acompanhados no Orby</small></span>${badge("Orby")}</div></section><section class="app-section-card">${sectionHead("Atividade recente","Ver histórico →")}<div class="app-mini-row"><b>Cadastro atualizado</b><span>Registro demonstrativo · hoje</span>${badge("Conferido","good")}</div><div class="app-mini-row"><b>Solicitação de benefício recebida</b><span>Registro demonstrativo · hoje</span>${badge("Em análise","info")}</div></section></div>`;
  if(view==="Colaboradores") return `${pageHead("GDOC / PESSOAS","Colaboradores","248 ativos · 7 com pendência documental","＋ Novo colaborador")}<div class="app-filterbar"><input class="app-input" data-search-input placeholder="⌕ &nbsp;Buscar por nome, CPF, e-mail ou cargo"/><select class="app-select"><option>Todos os setores</option><option>Operações</option><option>Financeiro</option></select><select class="app-select"><option>Status dos documentos</option><option>Com pendência</option><option>Completos</option></select></div><div class="app-table-wrap"><table class="app-table"><thead><tr><th>Nome</th><th>CPF</th><th>Cargo</th><th>Salário</th><th>Centro de custo</th><th>Admissão</th><th>Status docs</th><th>Contrato</th><th>VT</th><th>Sigilo</th><th>Ética</th></tr></thead><tbody>${personRows.map((r,i)=>`<tr data-row data-search="${Object.values(r).flat().join(" ").toLowerCase()}" data-record="${i}"><td><span class="app-avatar-sm">${r.initials}</span>${r.name}</td><td>${r.cpf}</td><td>${r.role}</td><td>${r.salary}</td><td>${r.cost}</td><td>${r.date}</td><td>${badge(r.docs.includes("!")?"1 pend.":"Completo",r.docs.includes("!")?"":"good")}</td>${r.docs.map(d=>`<td><i class="app-doc-mark ${d==="!"?"missing":""}">${d}</i></td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="app-footnote">Checklist e colunas de documentos configuráveis por tipo de colaborador.</p>`;
  if(view==="Orby") return `${pageHead("ORBY / PROCESSOS","Conformidade trabalhista","Tarefas, prazos e SLA em acompanhamento.","＋ Nova tarefa")}<div class="app-kpis">${kpi("PROCESSOS EM ABERTO","6","3 vencidos","tone-warn")}${kpi("SLA CUMPRIDO","96%","No período","tone-good")}${kpi("DOCUMENTOS PENDENTES","03","Conferência")}${kpi("EM PAUSA","02","Aguardando retomada")}</div><section class="app-section-card">${sectionHead("Tarefas recentes","Relatórios →")}<div class="app-mini-row"><b>Admissão · Pessoa 32</b><span>Documentos · vencimento hoje</span>${badge("Atenção")}</div><div class="app-mini-row"><b>Alteração de cadastro · Pessoa 31</b><span>Revisão · vence em 2 dias</span>${badge("Em andamento","info")}</div></section>`;
  return `${pageHead("GDOC / MÓDULOS",view,"Acompanhe lançamentos, saldos, competências e histórico.")}<div class="app-kpis">${kpi("REGISTROS NO PERÍODO","42","Atualizados")}${kpi("AGUARDANDO CONFERÊNCIA","12","Atenção","tone-warn")}${kpi("PROCESSADOS","236","No prazo","tone-good")}</div><section class="app-section-card">${sectionHead(`${view} · visão do período`,`Exportar ↓`)}<div class="app-mini-row"><b>Operações · Centro 042</b><span>Atualizado hoje às 09:42</span>${badge("Conferido","good")}</div><div class="app-mini-row"><b>Administrativo · Centro 018</b><span>Revisão pendente</span>${badge("Em aberto")}</div></section>`;
}

function screenAcademy(view,detailed){
  if(view==="Dashboard"||view==="Início") return `${pageHead("","Dashboard","Visão geral do sistema")}
    <div class="app-kpis">${kpi("USUÁRIOS ATIVOS","47","Colaboradores cadastrados")}${kpi("CURSOS ATIVOS","18","Cursos disponíveis")}${kpi("TRILHAS ATIVAS","5","Trilhas de aprendizagem")}${kpi("CERTIFICADOS EMITIDOS","86","Total demonstrativo")}</div>
    <div class="app-dash-lower"><section class="app-section-card">${sectionHead("↗ Cursos Recentes","Ver todos →")}${[["Curso de integração","1:00 · trilha de boas-vindas"],["Comunicação no trabalho","1:00 · desenvolvimento"],["Academy · Apresentação","0:30 · técnico"],["Boas práticas digitais","0:30 · comportamental"],["Organização e rotina","0:30 · técnico"]].map(([n,m])=>`<div class="app-mini-row"><span><b>${n}</b><small>${m}</small></span>${badge("ativo","good")}</div>`).join("")}</section><section class="app-section-card">${sectionHead("♙ Usuários Recentes","Ver todos →")}${[["Pessoa 01","Administrador"],["Pessoa 02","super_admin"],["Pessoa 03","Colaborador · Equipe A"],["Pessoa 04","Colaborador · Equipe B"],["Pessoa 05","Colaborador · Equipe C"]].map(([n,m])=>`<div class="app-mini-row"><span><b>${n}</b><small>${m}</small></span>${badge(m.includes("admin")?"admin":"colaborador","good")}</div>`).join("")}</section></div>`;
  if(view==="Certificados"||view==="Meus Certificados") return `${pageHead("ACADEMY / CERTIFICADOS","Certificados","Emissões de exemplo com validação demonstrativa.")}<div class="app-certificate-grid">${["Curso de integração","Comunicação no trabalho","Boas práticas digitais"].map(x=>`<div class="app-certificate"><span>ACADEMY · CERTIFICADO</span><i>✳</i><b>${x}</b><small>Diego Tavares · exemplo fictício</small><button data-action="certificate">Verificar certificado ↗</button></div>`).join("")}</div>`;
  if(view==="Trilhas"||view==="Minhas Trilhas") return `${pageHead("ACADEMY / APRENDIZADO","Trilhas","Percursos organizados por tema e área.")}<section class="app-section-card">${sectionHead("Trilhas ativas","2 trilhas")}${courseRow("Integração inicial","Trilha geral · 3 cursos",64)}${courseRow("Desenvolvimento profissional","Trilha comportamental · 5 cursos",30)}</section>`;
  if(view==="Palestrantes"||view==="Sugestões") return `${pageHead("ACADEMY / ADMINISTRAÇÃO",view,"Gerencie conteúdos e contribuições da comunidade.","＋ Novo registro")}<section class="app-section-card">${sectionHead(view,"Registros demonstrativos")}${["Pessoa 01 · Conteúdo de integração","Pessoa 02 · Comunicação","Pessoa 03 · Boas práticas"].map(x=>`<div class="app-mini-row"><b>${x}</b>${badge("Ativo","good")}</div>`).join("")}</section>`;
  if(view==="Relatórios") return `${pageHead("ACADEMY / INDICADORES","Relatórios","Acompanhe participação e conclusão dos cursos.")}<div class="app-kpis">${kpi("CONCLUSÃO","72%","Dados de exemplo")}${kpi("CURSOS PUBLICADOS","12","Disponíveis")}${kpi("TRILHAS","4","Ativas")}</div>`;
  if(view==="Minhas Lives") return `${pageHead("ACADEMY / AO VIVO","Lives","Encontros online de exemplo.")}<section class="app-section-card">${sectionHead("Próximas lives","Calendário →")}<div class="app-live-row"><span class="app-live-date">QUI<br/><b>15:00</b></span><span><b>Comunicação no trabalho</b><small>Pessoa 01 · sala demonstrativa</small></span><button class="app-btn" data-action="action">Ver detalhes</button></div></section>`;
  return `${pageHead("ACADEMY / BIBLIOTECA",view==="Cursos"?"Cursos":"Usuários","Cadastros e conteúdos de exemplo.","＋ Novo registro")}<div class="app-filterbar"><input class="app-input" data-search-input placeholder="⌕ &nbsp;Buscar curso ou pessoa"/><select class="app-select"><option>Todos os status</option><option>Ativo</option></select></div><section class="app-section-card">${sectionHead(view,"Registros recentes")}${["Curso de integração","Comunicação no trabalho","Boas práticas digitais"].map(x=>courseRow(x,"Conteúdo demonstrativo · 30 min",42)).join("")}</section>`;
}
function courseRow(title,meta,progress){return `<div class="app-course-row" data-row data-search="${title.toLowerCase()}"><span class="course-play">▶</span><span><b>${title}</b><small>${meta}</small><div class="mini-progress"><i style="width:${progress}%"></i></div></span><button class="app-btn outline" data-action="course">Continuar</button></div>`}

function screenPrisma(view,detailed){
  if(view==="Início"||view==="Dashboard"||view==="Visão geral") return `<section class="app-prisma-hero"><div><small>VISÃO GERAL · GLOBAL ADMIN</small><h3>Pessoas conectadas.<br/>Decisões mais claras.</h3><p>Acompanhe os principais sinais da organização e encontre o que precisa de atenção.</p><button class="app-link-row" data-view-link="Pessoas">Explorar pessoas&nbsp; →</button></div><span class="app-prisma-hero-art">✳</span></section><div class="app-prisma-kicker">EM NÚMEROS</div><h3 class="app-prisma-subheading">Panorama da organização</h3><div class="app-kpis">${kpi("PESSOAS ATIVAS","43","Na organização")}${kpi("DEPARTAMENTOS","8","Estrutura ativa")}${kpi("EQUIPES","6","Grupos de trabalho")}${kpi("PESQUISAS EM ANDAMENTO","3","Acompanhamento")}</div><div class="app-dash-lower"><section class="app-section-card">${sectionHead("Acesso rápido","Onde você quer ir?")}${["Pesquisas · Acompanhe e participe","Feedback · Reconheça e desenvolva","Reuniões 1:1 · Converse com intenção","Conecta · Sua voz tem espaço"].map((x,i)=>`<button class="app-link-row" data-view-link="${["Pesquisas","Feedback","Reuniões 1:1","Conecta"][i]}"><i>${["▤","♡","◷","◈"][i]}</i><span><b>${x.split(" · ")[0]}</b><small>${x.split(" · ")[1]}</small></span><span>↗</span></button>`).join("")}</section><section class="app-section-card">${sectionHead("Sua equipe","Pessoas e relações de trabalho")}${[["P1","Pessoa 03","Equipe A · Analista"],["P2","Pessoa 04","Equipe B · Especialista"],["P3","Pessoa 05","Equipe C · Coordenação"]].map(([i,n,r])=>`<div class="app-person-row"><span class="app-avatar-sm">${i}</span><span><b>${n}</b><small>${r}</small></span></div>`).join("")}</section></div>`;
  if(view==="Em destaque")return `${pageHead("PRISMA / COMUNICAÇÃO","Em destaque","Novidades, reconhecimentos e conversas da organização.")}<section class="app-section-card">${sectionHead("Publicações recentes","＋ Nova publicação")}<div class="app-post"><span class="app-avatar-sm">GC</span><div><b>Uma conquista de todo mundo.</b><small>Gente & Cultura · há 2 horas</small><p>Nosso time encerrou o mês com novos projetos no ar. Obrigado a cada pessoa que fez parte dessa entrega.</p><span>♡ 24 &nbsp; · &nbsp; ◯ 6 comentários</span></div></div><div class="app-post"><span class="app-avatar-sm">JM</span><div><b>Boas-vindas ao time.</b><small>Pessoa 16 · ontem</small><p>Mais uma etapa começa com gente nova e ideias em movimento.</p></div></div></section>`;
  if(view==="Meu PDI"||view==="Avaliações")return `${pageHead("PRISMA / DESENVOLVIMENTO",view,"Acompanhe objetivos, competências e ciclos de desenvolvimento.")}<div class="app-kpis">${kpi("AÇÕES EM ANDAMENTO","03","PDI atual")}${kpi("COMPETÊNCIAS","08","No seu perfil")}${kpi("CICLO ATUAL","2025","Avaliação de desempenho")}</div><section class="app-section-card">${sectionHead("Plano de Desenvolvimento Individual","Abrir PDI →")}<div class="app-mini-row"><b>Comunicação entre equipes</b><span>Em andamento · revisar em 18/12</span>${badge("Ativo","info")}</div><div class="app-mini-row"><b>Gestão de projetos</b><span>Próxima ação · curso recomendado</span>${badge("Planejado")}</div></section>`;
  return `${pageHead("PRISMA / PESSOAS",view,"Informação e participação em um mesmo espaço.")}<div class="app-filterbar"><input class="app-input" data-search-input placeholder="⌕ &nbsp;Buscar conteúdo"/><select class="app-select"><option>Todos os períodos</option></select></div><section class="app-section-card">${sectionHead(view,"Ver detalhes →")}<div class="app-mini-row"><b>Pesquisa de pulso · Equipe Operações</b><span>Encerramento em 18/12</span>${badge("Aberta","info")}</div><div class="app-mini-row"><b>Reunião 1:1 · alinhamento trimestral</b><span>Quinta-feira · 14:30</span>${badge("Agendada","good")}</div></section>`;
}

function screenMobiliza(view,detailed){
  const stages=[["Etapa 1 · Documentação",2],["Etapa 2 · Exames",3],["Etapa 3 · Treinamentos",2],["Etapa 4 · Integração",1]];
  const people=["Pessoa 03","Pessoa 04","Pessoa 05","Pessoa 06","Pessoa 07","Pessoa 08","Pessoa 09","Pessoa 10"];
  const board = `<div class="app-board-tools"><input class="app-input" data-search-input placeholder="⌕ &nbsp;Buscar colaborador..."/><input class="app-input" placeholder="⌕ &nbsp;Buscar por projeto..."/><button class="app-btn outline" data-action="filter">Limpar filtros</button></div><div class="app-opening-board">${stages.map(([stage,count],i)=>`<div class="app-opening-col" data-column><header><span>${stage}</span><small>${count}</small></header>${people.slice(i*2,i*2+2).map((person,k)=>`<button class="app-opening-card" data-row data-search="${person.toLowerCase()} projeto campo documentação exames treinamento integração" data-record="${i*2+k}"><b>${person}</b><small>${["Técnico de Campo","Analista de Operações","Assistente de Projeto","Supervisor de Campo"][((i*2)+k)%4]}</small><span>${["Projeto Exemplo B","Projeto Exemplo C","Projeto Exemplo A","Equipe Central"][((i*2)+k)%4]} · ${["2 docs pendentes","exame agendado","1 treinamento","integração amanhã"][i]}</span></button>`).join("")}</div>`).join("")}</div>`;
  if(view==="Requisição de Pessoal")return `${pageHead("MOBILIZA / RECRUTAMENTO & SELEÇÃO","Requisição de Pessoal","Vagas e candidaturas por etapa.","＋ Nova Vaga")}${board}`;
  if(view==="Início")return `${pageHead("CENÁRIO FICTÍCIO · DADOS DEMONSTRATIVOS","Bom dia, Diego.","Há processos de exemplo em acompanhamento.","＋ Abrir Requisição")}<section class="app-section-card">${sectionHead("Seu acesso","Administrador")}${[["Requisição","Admin"],["Admissão","Admin"],["Mobilização","Admin"]].map(([a,b])=>`<div class="app-mini-row"><span>${a}</span><b>${b}</b></div>`).join("")}</section><section class="app-section-card">${sectionHead("Situação dos seus processos","6 processos de exemplo")}${badge("Acompanhamento ativo","info")}<p class="app-subtle">Este cenário demonstra como os processos aparecem no fluxo.</p></section><section class="app-section-card">${sectionHead("Sua esteira, de ponta a ponta","Requisição → Admissão → Mobilização")}<div class="app-dash-lower">${["Requisição","Admissão","Mobilização"].map((x,i)=>`<div class="app-stat-card"><small>${i+1}. ${x.toUpperCase()}</small><b>2</b><span>em aberto · demonstração</span><div class="app-progress"><i style="width:${[40,55,30][i]}%"></i></div><small>Etapas fictícias em andamento</small></div>`).join("")}</div></section>`;
  if(view==="Mobilizações"||view==="Dashboard")return `${pageHead("MOBILIZA / OPERAÇÃO","Painel de Mobilização","Acompanhe pessoas, projetos e etapas de integração.","＋ Nova Mobilização")}${board}`;
  if(view==="Indicadores")return `${pageHead("MOBILIZA / INDICADORES","Visão do funil","Tempos por etapa e evolução das vagas.")}<div class="app-kpis">${kpi("VAGAS EM ANDAMENTO","09","No funil")}${kpi("TEMPO MÉDIO","18 dias","Abertura a conclusão")}${kpi("CONCLUÍDAS NO MÊS","06","Etapa final","tone-good")}</div><section class="app-section-card">${sectionHead("Tempo médio por etapa","Últimos 90 dias")}<div class="app-bar-list">${[["Aberta",58],["Etapa 2",36],["Etapa 3",71],["Concluído",29]].map(([x,n])=>`<div><span>${x}</span><i><b style="width:${n}%"></b></i><small>${Math.round(n/7)} dias</small></div>`).join("")}</div></section>`;
  return `${pageHead("MOBILIZA / PESSOAS",view,"Acompanhe mobilizações, treinamentos e dados da jornada.",view==="Admissão"?"＋ Iniciar admissão":"Ver jornada")}${board}`;
}

function screenAtlas(view,detailed){
  if(view==="Início") return `${pageHead("CENTRAL DE SERVIÇOS ATLAS","Bom dia, Diego.","Como podemos ajudar hoje? · Supervisor de TI")}
    <section class="app-atlas-welcome"><div class="app-home-search"><span>⌕</span><span>Descreva o que você precisa ou busque um chamado ou equipamento…</span><kbd>Buscar</kbd></div><p>Mais pedidos: ${["Acessos e permissões","Calibração","Desenvolvimento","Hardware"].map(x=>`<button class="app-chip" data-search-value="${x}">${x}</button>`).join(" ")}</p></section>
    <section class="app-section-card">${sectionHead("Do que você precisa?","Escolha o assunto e direcionamos para a equipe certa.")}<div class="app-module-grid">${[["Acessos e permissões","Abrir chamado"],["Desenvolvimento","Abrir chamado"],["Hardware","Abrir chamado"],["Identidade e autenticação","Abrir chamado"],["Infraestrutura","Abrir chamado"],["Rede e conectividade","Abrir chamado"],["Segurança","Abrir chamado"],["Sistemas internos","Abrir chamado"]].map(([n,d])=>`<button class="app-module" data-action="action"><i>◈</i><b>${n}</b><small>${d} →</small><span>→</span></button>`).join("")}</div><button class="app-link-row" data-view-link="Dashboard"><b>Ver todos os assuntos</b><span>＋</span><b>Não encontrei meu assunto</b></button></section>
    <div class="app-dash-lower"><section class="app-section-card">${sectionHead("Minhas solicitações","Ver todas →")}<div class="app-mini-row"><b>#HD-1024 · Acesso ao ambiente de demonstração</b><span>Atualizado hoje</span>${badge("Em atendimento","info")}</div><div class="app-mini-row"><b>#HD-1019 · Equipamento de trabalho</b><span>Atualizado ontem</span>${badge("Em triagem")}</div></section><section class="app-section-card">${sectionHead("Meus equipamentos","3 itens sob sua responsabilidade")}<div class="app-person-row"><span class="app-avatar-sm">NT</span><span><b>Notebook modelo A</b><small>Em uso · atribuído a Diego</small></span></div><div class="app-person-row"><span class="app-avatar-sm">MN</span><span><b>Monitor modelo B</b><small>Em uso · atribuído a Diego</small></span></div></section></div>`;
  if(view==="Ativos") return `${pageHead("ATLAS / INVENTÁRIO","Ativos",`${assetRows.length} registros nesta demonstração.`,"＋ Cadastrar ativo")}<div class="app-filterbar"><input class="app-input" data-search-input placeholder="⌕ &nbsp;Buscar por nome, série, marca..."/><input class="app-input" data-owner-search placeholder="♙ &nbsp;Buscar por proprietário..."/><select class="app-select" data-status-filter><option value="">Status</option><option>Em uso</option><option>Em estoque</option><option>Em manutenção</option></select><select class="app-select"><option>Tipo</option><option>Notebook</option><option>Monitor</option></select><select class="app-select"><option>Localidade</option><option>Unidade A</option></select></div><div class="app-table-wrap"><table class="app-table atlas-table"><thead><tr><th>Patrimônio</th><th>Tipo</th><th>Marca/Modelo</th><th>Nº Série</th><th>Proprietário</th><th>Status</th><th>Localidade</th><th>Ações</th></tr></thead><tbody>${assetRows.map((a,i)=>`<tr data-row data-search="${Object.values(a).join(" ").toLowerCase()}" data-record="${i}"><td>${a.id}</td><td>${a.type}</td><td>${a.model}</td><td>${a.serial}</td><td>${a.owner}</td><td>${badge(a.status,a.status==="Em uso"?"good":a.status==="Em estoque"?"info":"")}</td><td>${a.place}</td><td><button class="app-mini-action" data-action="detail" data-record="${i}">◉</button></td></tr>`).join("")}</tbody></table></div><p class="app-footnote">Seleção, filtros de status/tipo/localidade e atualização em massa estão disponíveis no sistema.</p>`;
  if(view==="Dashboard") return `${pageHead("ATLAS / DASHBOARD","Visão de ativos","Distribuição por tipo, status, departamento e ciclo de vida.")}<div class="app-kpis">${kpi("ATIVOS CADASTRADOS","46","No inventário")}${kpi("EM USO","31","Operacionais","tone-good")}${kpi("EM MANUTENÇÃO","12","Acompanhar","tone-warn")}${kpi("EM ESTOQUE","12","Disponíveis")}</div><div class="app-dash-lower"><section class="app-section-card">${sectionHead("Ativos por tipo","Filtrar período⌄")}<div class="app-bar-list">${[["Notebooks",78],["Monitores",56],["Celulares",32],["Periféricos",24]].map(([x,n])=>`<div><span>${x}</span><i><b style="width:${n}%"></b></i><small>${n}</small></div>`).join("")}</div></section><section class="app-section-card">${sectionHead("Por status operacional","Ver inventário →")}<div class="app-deadline-col"><div><span>Em uso</span><b>31</b></div><div><span>Em estoque</span><b>12</b></div><div><span>Em manutenção</span><b>12</b></div></div></section></div>`;
  if(view==="Help Desk")return `${pageHead("ATLAS / SUPORTE","Help Desk","Chamados, prioridade, responsáveis e SLA.","＋ Novo chamado")}<div class="app-kpis">${kpi("CHAMADOS ABERTOS","23","Acompanhar")}${kpi("CRÍTICOS","02","Ação imediata","tone-danger")}${kpi("DENTRO DO SLA","94%","Neste período","tone-good")}${kpi("TEMPO MÉDIO","5,4h","Para resolução")}</div><div class="app-filterbar"><input class="app-input" data-search-input placeholder="⌕ &nbsp;Buscar chamado"/><select class="app-select"><option>Todos os status</option><option>Em atendimento</option></select><select class="app-select"><option>Prioridade</option><option>Crítica</option></select></div><section class="app-section-card">${sectionHead("Chamados recentes","Ver relatórios →")}<div class="app-mini-row"><b>#HD-2048 · Acesso à VPN</b><span>Alta prioridade ·vence em 1h20</span>${badge("Em triagem")}</div><div class="app-mini-row"><b>#HD-2043 · Notebook sem áudio</b><span>TI · atualizado há 2h</span>${badge("Em atendimento","info")}</div></section>`;
  return `${pageHead("ATLAS / TECNOLOGIA",view,"Inventário, pessoas e governança com histórico.")}<div class="app-kpis">${kpi("REGISTROS","46","Inventário")}${kpi("EM USO","31","Atribuídos")}${kpi("PENDÊNCIAS","12","Revisar","tone-warn")}</div><section class="app-section-card">${sectionHead(view,"Gerenciar →")}<div class="app-mini-row"><b>Usuários e acessos corporativos</b><span>Sincronização e termos de responsabilidade</span>${badge("Ativo","good")}</div><div class="app-mini-row"><b>Segredos e licenças</b><span>Validade, ambientes e auditoria de acesso</span>${badge("Governado","info")}</div></section>`;
}

function renderApp(project, view="", detailed=false){
  const active=view||project.nav[0];
  const renderers={solicita:screenSolicita,gdoc:screenGdoc,academy:screenAcademy,prisma:screenPrisma,mobiliza:screenMobiliza,atlas:screenAtlas};
  const content=renderers[project.id](active,detailed);
  return `<div class="app-shell app-${project.id}" data-system="${project.id}"><header class="app-topbar"><div class="app-logo"><span class="app-logo-mark">${project.brand.slice(0,2).toUpperCase()}</span>${project.brand}</div><div class="app-breadcrumb">${project.name} &nbsp;/&nbsp; ${active}</div><div class="app-top-actions"><span class="app-top-search">⌕ &nbsp;Buscar</span><span>♧</span>${avatar("DT")}</div></header><aside class="app-sidebar ${["gdoc","academy","prisma"].includes(project.id)?"dark-sidebar":""}"><div class="app-sidebar-title">${project.id==="mobiliza"?"WORKSPACE":"MENU"}</div>${project.nav.map((n,i)=>`<button class="app-menu ${n===active?"active":""}" data-view="${esc(n)}"><i>${icons[i%icons.length]}</i>${esc(n)}</button>`).join("")}<div class="app-user">${avatar("DT")}<span class="app-user-copy"><b>Diego Tavares</b><small>${project.id==="academy"?"Colaborador":"Administrador"}</small></span><span>⌄</span></div></aside><main class="app-main" data-app-content>${content}</main></div>`;
}

function projectHref(project){return project.demo?"demo.html?produto="+encodeURIComponent(project.id):"systems.html#"+project.id+"-case";}
function casePreview(project){
  const steps=project.caseStages.map((stage,index)=>'<li><span>'+String(index+1).padStart(2,"0")+'</span><b>'+esc(stage)+'</b></li>').join("");
  return '<div class="case-preview" aria-label="'+esc(project.caseLabel)+'"><div class="case-preview-top"><span><i></i> CASE DE PRODUTO</span><b>'+esc(project.name)+'</b></div><p>'+esc(project.caseLabel)+'</p><h4>Um ciclo de gestão conectado</h4><ol>'+steps+'</ol><small>Representação conceitual do fluxo · sem captura de interface</small></div>';
}
function makeSlide(project){
  const href=projectHref(project);
  if(!project.demo)return '<div class="app-demo-preview case-preview-wrap">'+casePreview(project)+'<a class="preview-open-overlay" href="'+href+'" aria-label="Conhecer o case '+esc(project.name)+'"></a></div>';
  return '<div class="app-demo-preview"><div class="app-demo-window">'+renderApp(project,project.previewView||project.nav[0],false)+'</div><a class="preview-open-overlay" href="'+href+'" aria-label="Abrir demonstração de '+esc(project.name)+'"></a></div>';
}
function slideCopy(project){
  const features=project.features.map(f=>'<span><i>✳</i>'+esc(f)+'</span>').join("");
  const action=project.demo?"Abrir demonstração":"Conhecer o case";
  return '<div class="project-meta"><span class="project-number">'+project.number+'</span><span>'+project.category+'</span></div><h3>'+esc(project.name)+'</h3><h4>'+esc(project.tagline)+'</h4><p>'+esc(project.description)+'</p><div class="carousel-features">'+features+'</div><a class="carousel-open" href="'+projectHref(project)+'">'+action+' <span>↗</span></a>'+(project.demo?"":'<small class="carousel-case-note">'+esc(project.caseLabel)+'</small>');
}

const carouselEls={preview:document.querySelector("#carousel-preview"),copy:document.querySelector("#carousel-copy"),dots:document.querySelector("#carousel-dots"),counter:document.querySelector("#carousel-counter"),progress:document.querySelector("#carousel-progress"),wrap:document.querySelector("#project-carousel"),pause:document.querySelector("#carousel-pause")};
let activeSlide=0, carouselTimer=null, paused=false, userPaused=false, hoverPaused=false, focusPaused=false, carouselInView=false, pointerInteraction=false;
const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function syncCarousel(){paused=userPaused||hoverPaused||focusPaused||document.hidden||!carouselInView;clearTimeout(carouselTimer);animateProgress();if(carouselEls.pause){carouselEls.pause.setAttribute("aria-pressed",String(userPaused));carouselEls.pause.setAttribute("aria-label",userPaused?"Retomar apresentação":"Pausar apresentação");carouselEls.pause.textContent=userPaused?"▶":"Ⅱ";}if(!paused&&!reducedMotion)carouselTimer=setTimeout(()=>showSlide(activeSlide+1),9000);}
function animateProgress(){if(!carouselEls.progress)return;carouselEls.progress.classList.remove("playing");void carouselEls.progress.offsetWidth;if(!paused&&!reducedMotion)carouselEls.progress.classList.add("playing");}
function startCarousel(){syncCarousel();}
let slideSequence=0;
function showSlide(index,manual=false){
  if(!carouselEls.preview)return;
  const sequence=++slideSequence;
  clearTimeout(carouselTimer);
  activeSlide=(index+projects.length)%projects.length;
  const swap=async()=>{
    if(!reducedMotion && carouselEls.preview.innerHTML){
      await Promise.all([carouselEls.preview,carouselEls.copy].map(node=>animate(node,{opacity:[1,0],y:[0,-10],scale:[1,.994]},{duration:.22,ease:[.4,0,.8,.6]}).finished.catch(()=>{})));
      if(sequence!==slideSequence)return;
    }
    const project=projects[activeSlide];
    carouselEls.preview.innerHTML=makeSlide(project);
    carouselEls.copy.innerHTML=slideCopy(project);
    const capture=carouselEls.preview.querySelector(".system-capture img");
    if(capture&&!reducedMotion)animate(capture,{opacity:[.72,1],y:[7,0],scale:[.994,1]},{duration:.72,ease:[.22,1,.36,1]});
    carouselEls.counter.innerHTML=project.number+' <i>/</i> '+String(projects.length).padStart(2,"0");
    carouselEls.dots.innerHTML=projects.map((p,i)=>`<button class="carousel-dot" type="button" aria-label="Mostrar ${esc(p.name)}" aria-pressed="${i===activeSlide}" data-slide="${i}"><span class="carousel-tab-number">${p.number}</span><span class="carousel-tab-name">${esc(p.name)}</span></button>`).join("");
    carouselEls.dots.querySelectorAll("[data-slide]").forEach(b=>b.addEventListener("click",()=>showSlide(Number(b.dataset.slide),true)));
    if(reducedMotion){carouselEls.preview.style.opacity="1";carouselEls.copy.style.opacity="1";}
    else await Promise.all([carouselEls.preview,carouselEls.copy].map((node,i)=>animate(node,{opacity:[0,1],y:[14,0],scale:[.994,1]},{duration:i?.62:.78,delay:i?.06:0,ease:[.22,1,.36,1]}).finished.catch(()=>{})));
    if(sequence!==slideSequence)return;
    startCarousel();
  };
  swap();
  if(manual)syncCarousel();
}
if(carouselEls.wrap){
  carouselEls.wrap.addEventListener("pointerenter",()=>{hoverPaused=true;syncCarousel()});
  carouselEls.wrap.addEventListener("pointerleave",()=>{hoverPaused=false;syncCarousel()});
  document.addEventListener("pointerdown",()=>{pointerInteraction=true},{capture:true,passive:true});
  document.addEventListener("keydown",()=>{pointerInteraction=false},{capture:true});
  carouselEls.wrap.addEventListener("focusin",()=>{if(!pointerInteraction){focusPaused=true;syncCarousel()}});
  carouselEls.wrap.addEventListener("focusout",e=>{if(!carouselEls.wrap.contains(e.relatedTarget)){focusPaused=false;syncCarousel()}});
  document.addEventListener("visibilitychange",syncCarousel);
  carouselEls.pause?.addEventListener("click",()=>{userPaused=!userPaused;if(!userPaused){hoverPaused=false;focusPaused=false;}syncCarousel()});
  carouselEls.wrap.addEventListener("keydown",e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==="ArrowLeft"){e.preventDefault();showSlide(activeSlide-1,true)}if(e.key==="ArrowRight"){e.preventDefault();showSlide(activeSlide+1,true)}});
  inView(carouselEls.wrap,()=>{
    carouselInView=true;syncCarousel();
    return ()=>{carouselInView=false;syncCarousel();};
  },{amount:.28});
  document.querySelector("#carousel-prev").addEventListener("click",()=>showSlide(activeSlide-1,true));
  document.querySelector("#carousel-next").addEventListener("click",()=>showSlide(activeSlide+1,true));
  showSlide(0);
}
if(!reducedMotion&&matchMedia("(hover: hover) and (pointer: fine)").matches){
  hover(".carousel-open, .carousel-controls button, .systems-all-link, .contact-button",element=>{
    animate(element,{y:-2,scale:1.015},{duration:.2,ease:"easeOut"});
    return ()=>animate(element,{y:0,scale:1},{duration:.28,ease:[.22,1,.36,1]});
  });
}

const systemsGrid=document.querySelector("#systems-grid");
if(systemsGrid){
  systemsGrid.innerHTML=projects.map(project=>{
    const href=projectHref(project);
    const screen=project.demo?'<div class="system-card-mock">'+renderApp(project,project.previewView||project.nav[0],false)+'</div>':'<div class="system-card-case">'+casePreview(project)+'</div>';
    const label=project.demo?"Abrir demonstração":"Conhecer o case";
    const tech=[...project.technologies,...project.integrations.map(item=>"Integração: "+item),...(project.security||[])];
    const detail=tech.length?'<ul>'+tech.map(item=>'<li>'+esc(item)+'</li>').join("")+'</ul>':'<p>Detalhes de tecnologia não informados para este produto.</p>';
    const searchText=[project.name,project.segment,project.category,project.tagline,project.description,...project.features].join(" ");
    return '<article class="system-card reveal" id="project-'+esc(project.id)+'" data-segment="'+esc(project.segment)+'" data-search="'+esc(searchText)+'">'+
      '<a class="system-card-screen '+(project.demo?"":"is-case-screen")+'" href="'+href+'" aria-label="'+label+' '+esc(project.name)+'">'+screen+'</a>'+
      '<div class="system-card-content"><div class="system-card-meta"><span>'+project.number+'</span><span>'+esc(project.category)+'</span></div>'+
      '<h2>'+esc(project.name)+'</h2><h3>'+esc(project.tagline)+'</h3><p>'+esc(project.description)+'</p>'+
      '<details class="system-card-tech"><summary>Arquitetura, tecnologias e integrações</summary>'+detail+'</details>'+
      '<a class="system-card-link" href="'+href+'">'+label+' <span>↗</span></a></div></article>';
  }).join("");
  const searchInput=document.querySelector("#systems-search");
  const filterButtons=[...document.querySelectorAll("[data-system-filter]")];
  const resultsLabel=document.querySelector("#systems-results");
  const emptyState=document.querySelector("#systems-empty");
  const cards=[...systemsGrid.querySelectorAll(".system-card")];
  if(matchMedia("(hover: hover) and (pointer: fine)").matches){
    cards.forEach(card=>{
      let bounds;
      card.addEventListener("pointerenter",()=>{bounds=card.getBoundingClientRect()},{passive:true});
      card.addEventListener("pointermove",event=>{
        if(!bounds)bounds=card.getBoundingClientRect();
        card.style.setProperty("--spot-x",`${event.clientX-bounds.left}px`);
        card.style.setProperty("--spot-y",`${event.clientY-bounds.top}px`);
      },{passive:true});
      card.addEventListener("pointerleave",()=>{bounds=null;card.style.removeProperty("--spot-x");card.style.removeProperty("--spot-y")},{passive:true});
    });
  }
  let activeSegment="all";
  const normalizeText=value=>String(value).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt-BR").trim();
  const updateCatalog=()=>{
    const query=normalizeText(searchInput?.value||"");
    let visible=0;
    cards.forEach(card=>{
      const matchesSegment=activeSegment==="all"||card.dataset.segment===activeSegment;
      const matchesQuery=!query||normalizeText(card.dataset.search).includes(query);
      const shouldShow=matchesSegment&&matchesQuery;
      if(card.hidden===shouldShow){
        card.hidden=!shouldShow;
        if(shouldShow&&!reducedMotion)animate(card,{opacity:[0,1],y:[12,0],scale:[.99,1]},{duration:.42,ease:[.22,1,.36,1]});
      }
      if(shouldShow)visible++;
    });
    if(resultsLabel)resultsLabel.textContent=`${visible} ${visible===1?"produto encontrado":"produtos encontrados"}`;
    if(emptyState)emptyState.hidden=visible!==0;
  };
  if(matchMedia("(hover: hover) and (pointer: fine)").matches){
    hover(".system-card",element=>{
      animate(element,{y:-4,borderColor:"#64757c",boxShadow:"0 22px 54px #02060950"},{duration:.24,ease:"easeOut"});
      const image=element.querySelector(".system-card-screen img");
      if(image)animate(image,{scale:1.012},{duration:.48,ease:[.22,1,.36,1]});
      return ()=>{
        animate(element,{y:0,borderColor:"#34424b",boxShadow:"0 16px 45px #02060930"},{duration:.32,ease:[.22,1,.36,1]});
        if(image)animate(image,{scale:1},{duration:.42,ease:[.22,1,.36,1]});
      };
    });
  }
  searchInput?.addEventListener("input",updateCatalog);
  filterButtons.forEach(button=>button.addEventListener("click",()=>{
    activeSegment=button.dataset.systemFilter||"all";
    filterButtons.forEach(item=>item.setAttribute("aria-pressed",String(item===button)));
    updateCatalog();
  }));
  document.addEventListener("keydown",event=>{
    if(event.key==="/"&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||"")){
      event.preventDefault();searchInput?.focus();
    }
    if(event.key==="Escape"&&document.activeElement===searchInput&&searchInput.value){searchInput.value="";updateCatalog();}
  });
  updateCatalog();
}
document.querySelectorAll("[data-project-total]").forEach(node=>node.textContent=String(projects.length).padStart(2,"0"));

const fattorCase=document.querySelector("#fattor-case");
if(fattorCase){
  const project=projects.find(item=>item.id==="fattor");
  const flow=fattorCase.querySelector("[data-case-flow]");
  const features=fattorCase.querySelector("[data-case-features]");
  const technologies=fattorCase.querySelector("[data-case-technologies]");
  const security=fattorCase.querySelector("[data-case-security]");
  if(project&&flow)flow.innerHTML=project.caseStages.map((stage,index)=>'<li><span>'+String(index+1).padStart(2,"0")+'</span><b>'+esc(stage)+'</b></li>').join("");
  if(project&&features)features.innerHTML=project.features.map(item=>'<li>'+esc(item)+'</li>').join("");
  if(project&&technologies)technologies.innerHTML=project.technologies.map(item=>'<span>'+esc(item)+'</span>').join("");
  if(project&&security)security.innerHTML=[...project.security,...project.integrations].map(item=>'<span>'+esc(item)+'</span>').join("");
}

const data=window.portfolioData;
const capabilityList=document.querySelector("#capability-list");
if(capabilityList)capabilityList.innerHTML=data.corporateSolutions.map(area=>'<article class="capability-row" id="'+area.id+'"><span class="capability-number">'+area.number+'</span><div class="capability-copy"><h3>'+esc(area.title)+'</h3><p>'+esc(area.summary)+'</p></div><ul>'+area.capabilities.map(item=>'<li>'+esc(item)+'</li>').join("")+'</ul></article>').join("");
const aiToolList=document.querySelector("#ai-tool-list");
if(aiToolList)aiToolList.innerHTML=data.ai.tools.map(tool=>'<span>'+esc(tool)+'</span>').join("");
const aiActivities=document.querySelector("#ai-activities");
if(aiActivities)aiActivities.innerHTML=data.ai.activities.map((item,index)=>'<li><span>'+String(index+1).padStart(2,"0")+'</span>'+esc(item)+'</li>').join("");
const resultList=document.querySelector("#result-list");
if(resultList)resultList.innerHTML=data.results.map(item=>'<div class="result-row"><dt><strong>'+esc(item.value)+'</strong><span>'+esc(item.label)+'</span></dt><dd>'+esc(item.context)+'</dd></div>').join("");
const leadershipList=document.querySelector("#leadership-list");
if(leadershipList)leadershipList.innerHTML=data.experience.leadership.map(item=>'<li>'+esc(item)+'</li>').join("");
const operationsSummary=document.querySelector("#operations-summary");
if(operationsSummary)operationsSummary.textContent=data.experience.operations;
const methodSteps=document.querySelector("#method-steps");
if(methodSteps)methodSteps.innerHTML=data.method.map((item,index)=>'<li><span>'+String(index+1).padStart(2,"0")+'</span><div><h3>'+esc(item.title)+'</h3><p>'+esc(item.text)+'</p></div></li>').join("");
const contactEmail=document.querySelector("#contact-email");
if(contactEmail)contactEmail.href="mailto:"+data.contact.email;
const contactEmailAddress=document.querySelector("#contact-email-address");
if(contactEmailAddress){contactEmailAddress.href="mailto:"+data.contact.email;contactEmailAddress.querySelector("span").textContent=data.contact.email;}
const contactLinkedin=document.querySelector("#contact-linkedin");
if(contactLinkedin)contactLinkedin.href=data.contact.linkedin;
const contactGithub=document.querySelector("#contact-github");
if(contactGithub)contactGithub.href=data.contact.github;

document.querySelector("#year")?.replaceChildren(document.createTextNode(new Date().getFullYear()));
const revealGroups=["#systems-grid .system-card","#capability-list .capability-row","#ai-tool-list > *","#ai-activities > li","#result-list > .result-row","#leadership-list > li","#method-steps > li"];
const groupedNodes=new Set();
if(reducedMotion){document.querySelectorAll(".reveal").forEach(el=>el.classList.add("is-visible"));}
else{
  revealGroups.forEach(selector=>{
    const nodes=[...document.querySelectorAll(selector)].filter(node=>!node.hidden);
    if(nodes.length<2)return;
    nodes.forEach(node=>groupedNodes.add(node));
    const owner=nodes[0].parentElement;
    if(!owner)return;
    inView(owner,()=>{
      nodes.forEach(node=>node.classList.add("is-visible"));
      animate(nodes,{opacity:[0,1],y:[18,0]},{delay:stagger(.065,{startDelay:.04}),duration:.68,ease:[.22,1,.36,1]});
    },{amount:.12});
  });
  document.querySelectorAll(".reveal:not(.is-visible)").forEach(el=>{
    if(groupedNodes.has(el))return;
    inView(el,()=>{
      el.classList.add("is-visible");
      animate(el,{opacity:[0,1],y:[20,0]},{duration:.72,ease:[.22,1,.36,1]});
    },{amount:.14});
  });
}
window.portfolioProjects=projects;
window.renderPortfolioApp=renderApp;
window.portfolioMock={personRows,assetRows,jobRows};
const heroProductPreview=document.querySelector("#hero-app-preview");
if(heroProductPreview)heroProductPreview.innerHTML=`<div class="hero-mock-screen">${renderApp(projects[0],projects[0].previewView,false)}</div>`;
