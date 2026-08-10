# San Villodre Poms — site

## Estrutura de arquivos

```
index.html          → estrutura/conteúdo do site
css/style.css        → todo o visual (cores, layout, responsivo)
js/script.js          → menu mobile, carrossel, número do WhatsApp
img/dogs/             → fotos dos cães com nome (usadas no carrossel e nos filhotes)
img/hero/             → foto de fundo da capa (topo do site)
img/icons/             → ícone de patinha (favicon/logo) e avatar padrão dos depoimentos
```

Para publicar no GitHub Pages, envie **todos** esses arquivos e pastas mantendo
essa mesma estrutura (não é só o `index.html` — o site precisa das pastas
`css`, `js` e `img` juntas, no mesmo nível).

## Onde editar cada coisa

### Trocar o número de WhatsApp ou a mensagem automática
Abra `js/script.js`, primeiras linhas:
```js
const WHATS_NUMBER = "5551998926792";
const WHATS_MSG = encodeURIComponent("Olá! Vim pelo site...");
```

### Trocar a logo
Ainda não temos a logo definitiva, então o site usa um ícone de patinha.
Quando tiver o arquivo da logo:
1. Coloque o arquivo em `img/icons/` (ex: `logo.png`)
2. No `index.html`, procure os comentários `<!-- LOGO: ... -->` (aparecem no
   cabeçalho e no rodapé) e troque o `<svg class="logo-mark">...</svg>` por:
   `<img class="logo-mark" src="img/icons/logo.png" alt="Logo San Villodre Poms">`
3. Para o favicon (ícone da aba do navegador), troque o arquivo
   `img/icons/paw-icon.svg` por um ícone quadrado com a logo (formato .svg
   ou .png funcionam), ou ajuste o `<link rel="icon" ...>` no `<head>`.

### Trocar/adicionar fotos dos cães no carrossel ("Nossos cachorros")
As fotos ficam em `img/dogs/`. Para adicionar um cão novo, copie a foto para
essa pasta e adicione um bloco assim dentro de `<div class="carousel-track">`
no `index.html`:
```html
<div class="car-slide">
  <div class="car-photo"><img src="img/dogs/NOME-DO-ARQUIVO.jpeg" loading="lazy" alt="Nome, cão do San Villodre Poms"></div>
  <span class="car-name">Nome</span>
</div>
```

### Trocar as fotos e informações dos "Filhotes disponíveis"
Procure a seção `<section id="filhotes">` no `index.html`. Cada card
(`<div class="pup-card">`) tem a foto, o nome, uma descrição (idade, cor,
etc — hoje é só um texto de exemplo) e o status ("Disponível"/"Reservado").

### Adicionar foto e texto reais nos depoimentos
Procure a seção `<section id="depoimentos">`. Em cada `<div class="depo">`,
troque:
- o texto dentro de `<p>"..."</p>` pelo comentário real (copiado do Google Maps)
- `Nome do cliente — Cidade` pelo nome real
- o avatar: troque `src="img/icons/avatar-placeholder.svg"` pelo caminho de
  uma foto do cliente (coloque a foto em `img/` antes)
- a foto da postagem: troque o `src` dentro de `<div class="depo-photo">`
  pelo print/foto real da avaliação (hoje está usando fotos de exemplo da
  pasta `img/odogs/`)

### Trocar as fotos do carrossel "Nossos clientes e seus companheiros"
Procure a seção `<section id="clientes">`. Cada `<div class="car-slide">`
tem uma foto de exemplo (pasta `img/odogs/`), o nome do cliente e o nome do
cachorro — troque os três pelos dados reais de cada família. Para adicionar
mais uma família, copie um dos blocos e cole dentro de
`<div class="carousel-track" id="clientsTrack">`.

### Endereço / mapa
Na seção `<section id="localizacao">`, o mapa mostra a cidade de forma
aproximada (não o endereço exato), por segurança. Para mudar a cidade/região
exibida, edite o `src` do `<iframe>` (troque o texto depois de `q=` pela
localização desejada).

## Arquivo `_headers` (segurança)

Esse arquivo, na raiz do projeto, diz à Cloudflare quais regras extras de
segurança mandar em toda resposta do site. Não precisa mexer nele — só
saber o que cada linha faz:

- **X-Frame-Options: SAMEORIGIN**
  Impede que outro site "roube" o nosso e mostre ele escondido dentro de um
  iframe deles (usado em golpes de clique).

- **X-Content-Type-Options: nosniff**
  Impede que o navegador tente adivinhar o tipo de um arquivo de um jeito
  perigoso.

- **Referrer-Policy: strict-origin-when-cross-origin**
  Controla quanta informação o navegador entrega para outros sites quando
  alguém clica num link saindo do nosso site.

- **Permissions-Policy: geolocation=(), microphone=(), camera=()**
  Bloqueia de cara qualquer pedido de acesso à câmera, microfone e
  localização — coisas que o site nunca usa.

- **Content-Security-Policy**
  A regra mais importante: define de onde o site pode carregar coisas
  (fontes do Google, o mapa do Google, imagens, etc.) e bloqueia qualquer
  script estranho de rodar aqui dentro.

Para testar se está tudo ativo: acesse securityheaders.com e cole o link do
site publicado.