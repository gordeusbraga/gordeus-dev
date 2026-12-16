export const profile = {
  name: "Matheus Braga",
  fullName: "Matheus Braga Carraro Pedrosa",
  role: "Desenvolvedor Full Stack Sênior",
  location: "Belo Horizonte, MG",
  email: "matheusbcp.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/matheusbragadev",
  github: "https://github.com/gordeusbraga",
  resume: "/curriculo-matheus-braga.pdf",
};

export const about = [
  "Trabalho com sistemas de ponta a ponta: entendo a regra de negócio, modelo o banco, construo a API e a interface, faço o deploy e cuido da operação.",
  "Meu forte é o que fica por baixo da tela: banco bem modelado (PostgreSQL, multi-tenancy com RLS, consultas que aguentam centenas de milhares de registros), integrações que sobrevivem a rate limit e token expirado, e segurança pensada antes da primeira linha de código.",
  "Também sou quem vai atrás da causa quando algo quebra em produção e ninguém sabe por quê.",
];

export const award = {
  title: "Excelência Técnica 2026",
  issuer: "Aure Digital",
  date: "dez. 2026",
  text: "Reconhecimento anual ao profissional que o time procura para resolver os problemas técnicos mais difíceis.",
};

export type Case = {
  title: string;
  where: string;
  period: string;
  summary: string;
  points: string[];
  stack: string[];
  images?: { src: string; alt: string }[];
};

export const cases: Case[] = [
  {
    title: "Plataforma central de dados",
    where: "Aure Digital",
    period: "2026, em andamento",
    summary:
      "A empresa tinha 8 projetos de banco em 3 regiões, com as mesmas integrações sincronizadas em até 3 sistemas diferentes e três modelos de login. Sou responsável pela arquitetura que junta tudo numa base única.",
    points: [
      "Padrão de camadas por fonte, núcleo comum, domínio e marts, para cada integração (HubSpot, ClickUp, Meta Ads, Google Ads, Omie) entrar uma vez só.",
      "Controle de acesso por área, cargo e escopo aplicado no próprio banco, com chaves de API para os produtos dos clientes.",
      "Roadmap por fases com registro de decisões: backup fora do provedor com teste de restauração, MFA e inventário de segredos.",
    ],
    stack: ["PostgreSQL", "Supabase", "Node.js", "Docker"],
  },
  {
    title: "Aure E-com",
    where: "Aure Digital",
    period: "jun. 2026 até hoje",
    summary:
      "SaaS multi-tenant de analytics que junta pedidos, estoque, DRE, metas e mídia paga de várias lojas num painel só.",
    points: [
      "Camada de integrações com 9 plataformas (Shopify, Nuvemshop, Tray, VNDA, Bling, Tiny, Meta Ads, Google Ads e GA4), com OAuth 2.0, renovação de tokens, rate limits e deduplicação de pedidos.",
      "Fim dos timeouts em consultas sobre cerca de 130 mil pedidos, com campos materializados via trigger e índices criados sem travar a sincronização de 15 em 15 minutos.",
      "Sincronizações longas em segundo plano, com progresso visível e trava contra execução duplicada.",
    ],
    stack: ["Next.js", "Express", "TypeScript", "PostgreSQL (RLS)", "Docker", "GitHub Actions"],
  },
  {
    title: "AureDash",
    where: "Aure Digital",
    period: "set. 2026 até hoje",
    summary:
      "Reescrita de um sistema legado de cerca de 60 telas, reduzido ao que a operação realmente usa: acompanhar 364 projetos de mídia paga pelos dias sem otimização, saldo e investimento.",
    points: [
      "Pipelines agendados entre ClickUp, Meta Ads, Google Ads e HubSpot, com carga incremental e registro de cada execução.",
      "Regras de negócio em funções puras, cobertas por mais de 100 testes automatizados.",
      "8 papéis de acesso com RBAC no backend e RLS no banco.",
    ],
    stack: ["Next.js", "Express", "TypeScript", "PostgreSQL", "Vitest", "Nginx"],
  },
  {
    title: "Dashboards para clientes",
    where: "Aure Digital",
    period: "2026",
    summary:
      "Painéis usados por clientes de saúde e por uma rede de academias para ver quanto cada campanha realmente trouxe.",
    points: [
      "Atribuição de campanhas do Meta e do Google Ads até o procedimento realizado ou a matrícula do aluno, separando clientes novos e recorrentes.",
      "Correções em produção: conexão do banco travada por transação encerrada, rate limit da Meta e fuso horário diferente por conta do Google Ads.",
      "Deploy automático depois do CI, com imagens publicadas no GitHub Container Registry.",
    ],
    stack: ["Next.js", "PostgreSQL", "Drizzle", "pg-boss", "Turborepo"],
  },
  {
    title: "Aure Social",
    where: "Aure Digital",
    period: "set. 2026 até hoje",
    summary:
      "Sistema de planejamento e aprovação de conteúdo que substituiu o Notion da agência.",
    points: [
      "Fluxo de aprovação com 10 estados e controle da cota de posts contratada por cada cliente.",
      "Link público de aprovação sem login, desenhado a partir de uma modelagem de ameaças com 9 vetores.",
      "Testes de isolamento entre clientes e testes E2E no CI, que também barra o build se uma chave secreta vazar para o front-end.",
    ],
    stack: ["Next.js", "Express", "Supabase", "Playwright"],
  },
  {
    title: "Print Minas",
    where: "Freelance",
    period: "dez. 2025 a abr. 2026",
    summary:
      "Sistema sob medida para uma empresa de locação de impressoras: orçamentos, contratos, estoque e equipe. Fui o único desenvolvedor, do levantamento com o cliente ao deploy.",
    points: [
      "Geração automática de propostas e contratos em PDF.",
      "Back-end em Node.js com Fastify e Prisma sobre PostgreSQL, rodando em Docker numa VPS Linux.",
    ],
    stack: ["Next.js", "Fastify", "Prisma", "PostgreSQL", "Docker"],
    images: [
      { src: "/projects/printminas-visaogeral.png", alt: "Visão geral do sistema Print Minas" },
      { src: "/projects/printminas-propostas.png", alt: "Tela de propostas" },
      { src: "/projects/printminas-contratos.png", alt: "Tela de contratos" },
    ],
  },
];

export const skills: { label: string; items: string }[] = [
  { label: "Linguagens", items: "TypeScript, JavaScript, SQL" },
  { label: "Front-end", items: "React, Next.js, Tailwind CSS" },
  { label: "Back-end", items: "Node.js, Express, Fastify, APIs REST, OAuth 2.0, filas e jobs" },
  { label: "Banco de dados", items: "PostgreSQL, Supabase, Prisma, Drizzle" },
  { label: "Infra", items: "Docker, GitHub Actions, Linux, Nginx, Caddy" },
  { label: "Segurança", items: "RBAC, RLS, modelagem de ameaças, pentest (Burp Suite)" },
  { label: "IA", items: "Claude Code, integração de LLMs, n8n" },
];
