# The Fluency Era — site

Site estático (HTML + CSS + JavaScript puro). Não precisa instalar nada nem compilar.

## Estrutura
- `index.html` — todos os textos, preços e links
- `css/style.css` — visual; as cores e fontes estão no bloco `:root`, no começo do arquivo
- `js/main.js` — configurações no topo (número do WhatsApp, link do formulário, data limite da promoção)
- `assets/` — fotos e logo · `fonts/` — fontes

## Publicar no GitHub Pages
1. Crie um repositório no GitHub e envie **o conteúdo desta pasta** (o `index.html` precisa ficar na raiz do repositório).
2. Em *Settings → Pages*, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)`.
3. Em alguns minutos o site abre em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Domínio próprio
1. Compre o domínio (para .com.br, o Registro.br).
2. Em *Settings → Pages → Custom domain*, digite o domínio. O GitHub cria o arquivo `CNAME` sozinho.
3. No painel do domínio, aponte o DNS conforme a página de ajuda do GitHub Pages ("Managing a custom domain"): registros `A` para o domínio raiz e `CNAME` para o `www`.
4. Marque *Enforce HTTPS* quando a opção ficar disponível.

## Depois de 30/11 (fim da Black Friday)
- `js/main.js`: troque `deadline` (ou remova o contador no `index.html`, bloco `id="countdown"`).
- `index.html`: atualize a `meta description`, a faixa "Black Friday · reserva até 30/11", o cartão "Condição especial de reserva", os selos "Condição Black Friday" e as seções de condições e perguntas frequentes.
