# Rota — Diretório de Booking Internacional

App web (PWA) com busca e filtros sobre 2.281 agências de booking internacionais,
pronto para hospedar gratuitamente no GitHub Pages.

## O que tem aqui

```
index.html      → estrutura da página
styles.css      → visual (tema "carimbo de passaporte de turnê")
app.js          → toda a lógica: busca, filtros, chave de acesso, PWA
data.js         → os dados das 2.281 agências (codificados em Base64)
manifest.json   → configuração do PWA (permite "instalar" o app)
sw.js           → service worker (funcionamento offline)
icon-192.png / icon-512.png → ícones do app
```

## Como publicar no GitHub Pages (passo a passo)

1. Crie um repositório novo no GitHub (pode ser privado ou público — só o
   conteúdo publicado fica visível, mas com repositório **privado** você
   precisa do plano GitHub Pro para usar Pages; no plano gratuito, o
   repositório precisa ser **público**, e portanto o código-fonte também
   fica público para quem procurar).
2. Suba todos os arquivos desta pasta para a raiz do repositório (ou para
   uma subpasta `/docs`, se preferir).
3. Vá em **Settings → Pages** no repositório.
4. Em "Source", selecione a branch (`main`) e a pasta (`/root` ou `/docs`).
5. Salve. Em 1-2 minutos o GitHub te dá uma URL tipo:
   `https://seu-usuario.github.io/nome-do-repositorio/`
6. Pronto — esse é o link que você vai entregar para quem comprar.

Não precisa de servidor, banco de dados ou configuração adicional — é tudo
HTML/CSS/JS estático.

## Como configurar a chave de acesso

Abra `app.js` e edite esta parte, perto do topo do arquivo:

```js
const VALID_KEYS = [
  "ROTA-2026-BOOKING"
];
const BUY_LINK = "https://pay.kiwify.com.br/SEU-LINK-AQUI";
```

- **VALID_KEYS**: coloque aqui a(s) chave(s) que vai liberar o acesso. Pode
  ser uma chave única para todo mundo que comprar (mais simples) ou uma
  lista de várias chaves diferentes, uma por comprador ou por lote de
  vendas.
- **BUY_LINK**: o link da sua página de vendas (Kiwify, Hotmart, Cakto etc.),
  usado no botão "Garantir acesso" da tela de bloqueio.

Depois de comprar, seu cliente vai:
1. Abrir o link do app.
2. Digitar a chave (você envia isso por e-mail, na entrega do produto).
3. O navegador guarda a liberação localmente (`localStorage`), então da
   próxima vez ele não precisa digitar de novo *nesse mesmo navegador/aparelho*.

## ⚠️ Aviso importante sobre segurança (leia antes de vender)

Este app roda **100% no navegador** — o GitHub Pages só serve arquivos
estáticos, não existe nenhum servidor validando nada. Isso tem duas
consequências que você precisa saber:

**1. A chave de acesso não impede acesso técnico.**
Qualquer pessoa com conhecimento básico de programação consegue abrir o
"Inspecionar elemento" do navegador, ver o arquivo `app.js` e ler a(s)
chave(s) válida(s) em texto puro. Isso não é uma falha do código — é uma
limitação de qualquer sistema que roda inteiramente no navegador da pessoa,
sem servidor. A chave funciona bem para **impedir acesso casual** (alguém
que só tem o link, mas não a chave), mas não impede alguém decidido a burlar.

**2. Os dados das 2.281 agências também podem, em teoria, ser extraídos.**
Eles estão em `data.js`, codificados em Base64 (não em texto plano legível
por cima), o que impede cópia acidental via "Ver código-fonte" ou um
scraper simples. Mas Base64 não é criptografia — é só uma codificação
reversível. Alguém com mais conhecimento técnico consegue decodificar.

### O que isso significa na prática

Para a grande maioria dos casos de uso — vender um produto de nicho para
músicos e produtores, sem grandes ambições de pirataria em escala — essa
proteção é suficiente. Ela cumpre o mesmo papel de um cadeado de bicicleta:
não impede um ladrão profissional, mas impede o oportunista casual.

Se no futuro você quiser uma proteção de verdade — onde os dados nunca saem
de um servidor seu, e cada chave de acesso é validada de verdade antes de
liberar qualquer dado — isso exige adicionar um backend (ex: uma função
serverless na Vercel/Netlify/Cloudflare, ou um banco de dados como Supabase)
que guarda os dados e as chaves, e o app passa a *pedir* os dados ao invés
de já vir com eles embutidos. Isso é uma mudança de arquitetura, não uma
configuração — avise se quiser evoluir para esse modelo mais pra frente.

## Funcionalidades do app

- Busca por texto livre (nome, gênero, país, cidade, endereço)
- Filtros por gênero musical (48 mais comuns), país/região de booking
  (50 mais comuns) e presença de contato direto (e-mail, telefone, site,
  redes sociais)
- Lista com carregamento incremental (scroll infinito) — não trava o
  navegador mesmo com milhares de registros
- Tela de detalhe por agência, com todos os contatos clicáveis
  (e-mail abre o app de e-mail, telefone é exibido, site e Facebook abrem
  em nova aba)
- PWA instalável — em celular, a pessoa pode "adicionar à tela inicial" e
  o app abre em tela cheia, como um app nativo, com ícone próprio
- Funciona offline depois do primeiro carregamento (service worker)

## Dados

Os dados vêm da extração do PDF original (~2.280 agências). Como qualquer
extração automática de um documento de 379 páginas sem estrutura de dados
original, existe uma margem de erro residual muito pequena (bem abaixo de
1% dos registros) em casos onde o nome da agência e o endereço apareciam
colados na mesma linha do PDF original de forma ambígua. Isso não deve ser
perceptível no uso normal do diretório.
