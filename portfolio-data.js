window.portfolioData = {
  projects: [
    {
      id: "solicita",
      number: "01",
      name: "Solicita",
      brand: "Solicita",
      segment: "Operações",
      category: "COMPRAS · PROCESSOS · DESPESAS",
      tagline: "Decisões de compra com contexto.",
      description: "Centraliza requisições, compras, viagens e despesas em fluxos visíveis, com aprovações por alçada e histórico de cada etapa.",
      features: ["Requisições, cotações e compras emergenciais", "Conferência fiscal, benefícios e prestação de contas", "Fluxos por alçada, RBAC, RLS e trilhas de auditoria"],
      nav: ["Painel", "Solicitações", "Compras emergenciais", "Recargas", "Prestação de Contas", "Análises"],
      previewView: "Painel",
      demo: true,
      technologies: ["React", "TypeScript", "TanStack Start", "PostgreSQL", "APIs", "Webhooks", "Zod", "jsPDF", "SheetJS"],
      integrations: ["Integração bidirecional com o gDoc"]
    },
    {
      id: "fattor",
      number: "02",
      name: "Fattor",
      brand: "Fattor",
      segment: "Operações",
      category: "CONTRATOS · OPERAÇÕES · RESULTADOS",
      tagline: "Do contrato ao resultado operacional.",
      description: "Plataforma de gestão do ciclo de receitas, contratos e operações, conectando escopo, execução, custos e resultado.",
      features: ["Contratos, aditivos, vigências e cronogramas WBS", "Medições de serviços, quantidades e despesas operacionais", "DRE e indicadores mensais e acumulados"],
      nav: [],
      previewView: "",
      demo: false,
      caseLabel: "Case conceitual · sem demonstração navegável",
      caseStages: ["Contrato", "Cronograma WBS", "Medição", "Despesas", "DRE"],
      technologies: ["React", "TypeScript", "PostgreSQL", "APIs", "Edge Functions", "Rotinas automatizadas"],
      integrations: ["Notificações e atualização automática de prazos"],
      security: ["RBAC", "RLS", "Auditoria"]
    },
    {
      id: "gdoc",
      number: "03",
      name: "gDoc",
      brand: "gDoc · Gestão de Pessoas",
      segment: "Pessoas",
      category: "RH · DEPARTAMENTO PESSOAL · DOCUMENTOS",
      tagline: "A operação de pessoas, conectada.",
      description: "Integra prontuários, documentos, benefícios, folha, jornada e processos trabalhistas com histórico, tarefas e acompanhamento de SLA.",
      features: ["Prontuário, checklists e histórico de colaboradores", "Benefícios, folha, jornada e banco de horas", "Tarefas, regras, relatórios e controle granular de acesso"],
      nav: ["Início", "gDoc", "Hub de Benefícios", "Orby", "Solicitações", "Logs"],
      previewView: "Início",
      demo: true,
      technologies: ["React", "TypeScript", "TanStack Start", "PostgreSQL", "Cloudflare Workers", "jsPDF", "SheetJS"],
      integrations: ["Integração bidirecional com o Solicita"]
    },
    {
      id: "prisma",
      number: "04",
      name: "Prisma Core",
      brand: "Prisma Core",
      segment: "Pessoas",
      category: "PESSOAS · CULTURA · DESENVOLVIMENTO",
      tagline: "Pessoas conectadas. Decisões mais claras.",
      description: "Plataforma de People Tech para conectar estrutura organizacional, comunicação, desenvolvimento e governança de pessoas.",
      features: ["Organograma, colaboradores e arquitetura multiempresa", "Feedback, reuniões 1:1, PDI e avaliações", "Pesquisas, ouvidoria, clima, RLS, RBAC e auditoria"],
      nav: ["Visão geral", "Pessoas", "Em Destaque", "Último acesso", "Estrutura Organizacional", "Administração", "Feedback", "Reuniões 1:1", "Minhas avaliações", "Pesquisas", "Avaliações de desempenho", "PDI", "Conecta"],
      previewView: "Visão geral",
      demo: true,
      technologies: ["React", "TypeScript", "PostgreSQL", "Arquitetura multi-tenant"],
      integrations: [],
      security: ["Controle granular de acesso", "Proteção de informações sensíveis", "Anonimato nas funções aplicáveis"]
    },
    {
      id: "atlas",
      number: "05",
      name: "Atlas",
      brand: "Atlas · Serviços de TI",
      segment: "Tecnologia",
      category: "SERVIÇOS · ATIVOS · GOVERNANÇA DE TI",
      tagline: "Suporte e ativos com histórico.",
      description: "Central de serviços internos que conecta atendimento, ativos, usuários corporativos e governança de credenciais.",
      features: ["Help Desk, catálogo e acompanhamento de solicitações", "Inventário e gestão de ativos", "Usuários corporativos, segredos, relatórios e integração com Entra ID"],
      nav: ["Início", "Dashboard", "Ativos", "Usuários Corporativos", "Governança de Segredos", "Help Desk", "Relatórios"],
      previewView: "Início",
      demo: true,
      technologies: [],
      integrations: ["Microsoft Entra ID"]
    },
    {
      id: "mobiliza",
      number: "06",
      name: "Mobiliza",
      brand: "Mobiliza · Mobilização",
      segment: "Pessoas",
      category: "MOBILIZAÇÃO · ADMISSÃO · PENDÊNCIAS",
      tagline: "Cada etapa de mobilização, visível.",
      description: "Organiza e acompanha a mobilização de colaboradores, da requisição à integração, com etapas, pendências e rastreabilidade.",
      features: ["Requisição de pessoal, admissão e mobilizações", "Etapas, informações e pendências por processo", "Acompanhamento operacional por perfil"],
      nav: ["Início", "Requisição de Pessoal", "Admissão", "Mobilizações", "Colaboradores Mobilizados", "Indicadores"],
      previewView: "Início",
      demo: true,
      technologies: [],
      integrations: []
    },
    {
      id: "academy",
      number: "07",
      name: "Academy",
      brand: "Academy",
      segment: "Treinamento",
      category: "TREINAMENTO · CURSOS · CERTIFICADOS",
      tagline: "Aprender também pode ter um bom fluxo.",
      description: "LMS para organizar treinamentos corporativos, cursos, trilhas, lives, avaliações e certificados digitais.",
      features: ["Gestão de usuários e colaboradores", "Cursos, trilhas, lives e avaliações", "Certificados digitais e relatórios de acompanhamento"],
      nav: ["Dashboard", "Usuários", "Colaboradores", "Cursos", "Trilhas", "Certificados", "Cert. Dinâmicos", "Certificado externo", "Templates", "Palestrantes", "Sugestões", "Relatórios"],
      previewView: "Dashboard",
      demo: true,
      technologies: [],
      integrations: []
    }
  ],
  corporateSolutions: [
    {
      id: "microsoft",
      number: "01",
      title: "Microsoft 365 e SharePoint",
      summary: "Estruturo ambientes corporativos para organizar informação, acessos e colaboração entre serviços.",
      capabilities: ["Microsoft 365, SharePoint Online, Teams e OneDrive", "Microsoft Entra ID e Active Directory", "Sites, bibliotecas, documentos e permissões", "Identidade, governança de acessos e Microsoft Graph"]
    },
    {
      id: "automation",
      number: "02",
      title: "Power Platform, automação e integrações",
      summary: "Transformo rotinas manuais em fluxos conectados, com regras, aprovações, notificações e retorno para a operação.",
      capabilities: ["Power Apps e Power Automate", "APIs REST, Microsoft Graph e webhooks", "n8n, PowerShell e VBA", "Integrações entre plataformas e sistemas"]
    },
    {
      id: "data",
      number: "03",
      title: "Dados e Business Intelligence",
      summary: "Organizo bases dispersas e modelo indicadores para apoiar acompanhamento e decisão gerencial.",
      capabilities: ["Power BI, Power Query e DAX", "PostgreSQL, SQL Server, Supabase e SQL", "Modelagem de dados e integração de bases", "Indicadores e dashboards gerenciais"]
    },
    {
      id: "infrastructure",
      number: "04",
      title: "Infraestrutura, segurança e governança",
      summary: "A experiência operacional de TI complementa o desenvolvimento: acesso, segurança e continuidade fazem parte da solução.",
      capabilities: ["Windows Server, Active Directory e Entra ID", "Redes, VPN, DNS, DHCP e firewalls", "Segurança da informação, ativos e continuidade", "Governança de TI, fornecedores e licenças"]
    }
  ],
  ai: {
    tools: ["ChatGPT", "Claude", "OpenAI Codex", "Lovable"],
    activities: ["Organização de requisitos e regras de negócio", "Prototipação e desenvolvimento assistido", "Geração, revisão e depuração de código", "Refatoração, documentação e apoio à arquitetura"],
    statement: "Uso inteligência artificial para ampliar minha capacidade de análise, desenvolvimento e resolução de problemas. Continuo responsável pelas decisões técnicas, implementação, validação e qualidade das entregas."
  },
  results: [
    {value: "50+", label: "automações implantadas", context: "Fluxos desenvolvidos para reduzir tarefas manuais e tornar rotinas mais consistentes."},
    {value: "~75%", label: "menos tempo em uma rotina", context: "Redução aproximada na execução de uma rotina mensal específica de gestão de licenças."},
    {value: "R$ 70 mil", label: "economia anual recorrente estimada", context: "Estimativa que considera otimizações de infraestrutura, licenciamento, contratos e fornecedores."},
    {value: "7", label: "soluções corporativas em 2026", context: "Desenvolvidas individualmente e integradas, com cenários validados para mais de 100 usuários."}
  ],
  experience: {
    leadership: ["Gestão de TI e liderança técnica", "Projetos, fornecedores e governança", "Planejamento e otimização de custos", "Interface com diretoria e áreas de negócio"],
    operations: "Experiência anterior em logística e administração, com coordenação de equipes de até 105 pessoas: 10 administrativas e 95 operacionais. Atuação com processos logísticos, WMS, inventário, indicadores e S&OP."
  },
  method: [
    {title: "Entender", text: "Ouvir as pessoas envolvidas e delimitar o problema de negócio."},
    {title: "Mapear", text: "Levantar requisitos e tornar visíveis as etapas, decisões e dependências."},
    {title: "Definir", text: "Especificar regras, dados, acessos e arquitetura."},
    {title: "Construir", text: "Projetar e desenvolver uma solução coerente com a rotina."},
    {title: "Conectar", text: "Integrar sistemas, plataformas e dados necessários ao fluxo."},
    {title: "Validar", text: "Revisar funcionamento, segurança e experiência com cenários representativos."},
    {title: "Evoluir", text: "Implantar, acompanhar e melhorar com base no uso e nos resultados."}
  ],
  contact: {
    email: "cdiegostavares@gmail.com",
    linkedin: "https://www.linkedin.com/in/cdiegotavares/",
    github: "https://github.com/diego-tavares"
  }
};
