# CYBERFORT — site institucional

Site estático em HTML5, CSS3 e JavaScript puro. Todos os arquivos ficam diretamente na raiz, sem diretórios de assets, imagens, CSS ou JavaScript.

## Publicação

1. Envie **todos os arquivos desta pasta** para a raiz do repositório GitHub.
2. Em **Settings → Pages**, escolha a branch e a pasta `/ (root)`.
3. Aguarde a publicação e abra o endereço gerado pelo GitHub Pages.
4. Para Vercel, importe o repositório como projeto estático, sem build command; o diretório de saída é `.`.

## Arquivos principais

- `index.html`: página inicial.
- Páginas `.html`: conteúdo institucional, serviços, segmentos, blog, contato e políticas.
- `style.css`, `pages.css`, `responsive.css`: estilos.
- `script.js`, `pages.js`, `animations.js`: navegação, formulários, filtros e microinterações.
- `config.js`: configurações públicas não secretas.
- `logo*.png`, `escudo.png`, `favicon.png`, `banner.webp`: identidade visual derivada do arquivo de marca fornecido.

## Formulários — ação necessária antes de produção

Os formulários não fingem envio. Em `config.js`, configure `formEndpoint` com a URL HTTPS de um endpoint real (por exemplo, uma função serverless ou serviço de formulários que aceite POST JSON e responda com status HTTP 2xx). O endpoint deve implementar validação no servidor, proteção antispam/rate limit, política de retenção e tratamento de dados conforme a LGPD. Sem endpoint, o site orienta o visitante a usar WhatsApp ou e-mail.

Não coloque tokens privados, credenciais de banco ou chaves `service_role` no JavaScript público.

## Painel administrativo

`admin.html` é uma página de informação de implantação, não um login falso. Um painel real com edição de conteúdo, usuários e solicitações exige backend. Para implementar, configure autenticação (por exemplo, Supabase Auth), tabelas e políticas RLS restritivas por usuário/perfil, validação no servidor e funções privilegiadas server-side. Nunca confie em esconder links ou em `localStorage` como controle de acesso.

## Conteúdo e dados

- Indicadores da Central de Segurança são explicitamente demonstrativos e fictícios.
- Não há depoimentos, clientes, certificações, estatísticas ou equipe inventados.
- O site não afirma que a fotografia de marca representa pessoas ou instalações reais.
- As páginas legais são uma minuta institucional. Revisar juridicamente e adequar aos tratamentos reais antes de publicar.

## Personalização

- Ajuste cores e tipografia em `style.css`.
- Ajuste `formEndpoint` e `siteUrl` em `config.js`.
- Edite os arquivos HTML diretamente; mantenha caminhos relativos, pois tudo está na raiz.
- Os efeitos sonoros são opcionais e só são ativados após clique. O navegador pode exigir interação antes de reproduzir áudio.

## Acessibilidade e desempenho

Inclui layout responsivo, navegação mobile, foco de formulário, preferência `prefers-reduced-motion` e efeitos 3D leves baseados em CSS. Three.js não é necessário para esta versão, evitando peso adicional e falhas de CDN.


## Reformulação visual — dezembro de 2026

A atualização preserva a estrutura multipágina e os recursos já existentes, com uma nova camada visual editorial em preto, branco, grafite e vermelho escuro. A logo oficial foi mantida sem redesenho.

### Arquivos novos
- `refinamento.css` — identidade visual, responsividade, animações, tela de entrada e estilos da página Nossa História.
- `experiencia.js` — carregamento de entrada por sessão, navegação responsiva, revelação durante a rolagem e movimento sutil do símbolo.
- `nossa-historia.html` — página institucional editorial com origem, significado do nome, propósito, valores e linha do tempo editável.

### Arquivos atualizados
- `index.html` e demais páginas HTML — navegação global, carregamento inicial, identidade visual compartilhada e ligação para Nossa História.
- `style.css` é mantido como base; a camada nova é carregada depois dele e de `responsive.css`.
- `script.js` — mantém progresso, ano, áudio opcional, cookies, formulários e busca, sem duplicar os novos controles de navegação.
- `sitemap.xml` — inclui Nossa História.

### Informações ainda necessárias
- Datas e marcos reais da trajetória da CyberFort para substituir os campos editoriais da linha do tempo.
- Narrativa confirmada sobre a origem da marca e evolução da identidade visual.
- Fotografia oficial de Enzo Lucca, caso queira substituir o espaço reservado.
- URLs oficiais de redes sociais, se existirem.
- Endpoint real de formulários e configuração de backend/autenticação para recursos administrativos em produção.
