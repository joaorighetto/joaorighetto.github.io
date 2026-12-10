// Textos fixos da página inicial. Projetos, resultados e experiência ficam em src/content/.
export const site = {
  nome: 'João Marcos',
  nomeCompleto: 'João Marcos Zuñeda Righetto',
  papel: 'Arquiteto de soluções: processos, automação e IA',
  descricao:
    'Mapeio o processo e depois automatizo, com Python, testes e proteções nos pontos críticos. Projetos num almoxarifado público, numa distribuidora veterinária e com dados públicos.',
  email: 'jm_zr@icloud.com',
  github: 'https://github.com/joaorighetto',
  curriculo: { href: '/curriculo-joao-marcos-righetto.pdf', rotulo: 'Baixar currículo (PDF, 66 KB)' },
};

export const hero = {
  overline: 'Arquiteto de soluções · processos, automação e IA',
  title: 'Primeiro o processo. <mark class="pf-mark">Depois a automação.</mark>',
  lead: 'Trabalhei em obra no Reino Unido, hoje chefio um almoxarifado público e escrevo os sistemas que ele usa. Começo pelo processo: quem pede, quem confere, onde o erro aparece. Depois automatizo, com testes e proteções nos pontos em que um erro custa caro.',
};

export const ferramentas = [
  'Python', 'Django', 'PostgreSQL', 'Playwright', 'HTMX', 'n8n',
  'API do Claude', 'WhatsApp Cloud API', 'MapLibre', 'pytest', 'Docker', 'QGIS',
];

export const secoes = {
  projetos: {
    label: 'Projetos',
    title: 'Processos diferentes, <span class="pf-hl">o mesmo método</span>',
  },
  resultados: { label: 'Resultados', title: 'Números que você pode <span class="pf-hl">conferir</span>' },
  metodo: { label: 'Método', title: 'Mapear, automatizar e <span class="pf-hl">proteger o que é crítico</span>' },
  sobre: { label: 'Sobre', title: 'Da obra ao almoxarifado, <span class="pf-hl">e ao código</span>' },
};

export const passos: [{ title: string; text: string }, { title: string; text: string }, { title: string; text: string }] = [
  { title: 'Mapear o processo', text: 'Acompanho quem faz o trabalho e anoto cada passo, cada exceção e onde o erro aparece. No almoxarifado, o pedido era feito de boca e anotado no papel.' },
  { title: 'Automatizar o que se repete', text: 'Formulário no lugar do papel, robô no lugar da digitação no ERP, resposta automática no WhatsApp.' },
  { title: 'Proteger o que é crítico', text: 'Preço, aceite e estoque oficial têm regra fixa no sistema, teste automatizado e conferência com a fonte. Na dúvida, o sistema para e chama uma pessoa.' },
];

export const sobre = {
  fotoAlt: 'João Marcos Zuñeda Righetto, retrato',
  paragrafo:
    'Trabalhei cerca de cinco anos em canteiros de obras no Reino Unido, operando manipulador telescópico. Hoje chefio o almoxarifado do SAEP, a autarquia de água e esgoto de Pirassununga, e construí o sistema que ele usa todo dia. Sou formado em Análise e Desenvolvimento de Sistemas, trabalhei como desenvolvedor freelancer e falo inglês fluente.',
  itens: [
    { title: 'Segurança', text: 'Quando o sistema não tem certeza, ele para e chama uma pessoa, em vez de arriscar um erro.' },
    { title: 'Qualidade', text: 'Testes automatizados e conferência com a fonte oficial. O resultado só vale depois de comparado.' },
    { title: 'Em uso real', text: 'A equipe do SAEP usa um desses sistemas todo dia desde 20/10/2026.' },
    { title: 'Desenvolvimento assistido por IA', text: 'Regras de negócio, testes e revisão sob minha responsabilidade.' },
  ],
};

export const contato = {
  title: 'Tem um processo que você <span class="pf-hl">quer melhorar</span>?',
  text: 'Me conte como ele funciona hoje, passo a passo. Respondo por e-mail.',
};
