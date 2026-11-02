# Publicação do site — pauloesteves.dev

Guia para pôr o site no ar no GitHub Pages, com o domínio `pauloesteves.dev`
registrado no Cloudflare. O site é estático (HTML/CSS/JS), sem build no servidor.

## O que há neste pacote

Só o que está publicado na primeira leva:

```
index.html            404.html            CNAME        .nojekyll
en/index.html         en/404.html
es/index.html         es/404.html
css/style.css         js/site.js
embeds/the-mineral-floor-v3.html
```

- `CNAME` já contém `pauloesteves.dev` (o GitHub lê este arquivo para fixar o domínio).
- `.nojekyll` desliga o processamento Jekyll do GitHub (necessário para servir as pastas como estão).

## 1. Criar o repositório e subir os arquivos

1. No GitHub (conta `estevespauloluiz-sudo`), crie um repositório público, por exemplo `pauloesteves-site`.
2. Suba **o conteúdo** desta pasta na **raiz** do repositório — não a pasta `pauloesteves-site/` em si. Ou seja, `index.html` deve ficar na raiz do repositório, e não dentro de uma subpasta.
   - Pela web: "Add file" → "Upload files" → arraste todos os arquivos e pastas.
   - Por linha de comando, dentro da pasta descompactada:
     ```
     git init
     git add -A
     git commit -m "Primeira publicação: home"
     git branch -M main
     git remote add origin https://github.com/estevespauloluiz-sudo/pauloesteves-site.git
     git push -u origin main
     ```

## 2. Ligar o GitHub Pages

1. No repositório: Settings → Pages.
2. Em "Build and deployment", Source = "Deploy from a branch".
3. Branch = `main`, pasta = `/ (root)`. Salve.
4. Em "Custom domain", confirme `pauloesteves.dev` (o arquivo CNAME já preenche). Salve.

## 3. DNS no Cloudflare

No painel do Cloudflare, na zona `pauloesteves.dev`, crie:

- **Apex** `pauloesteves.dev` — quatro registros **A**, todos em **DNS only** (nuvem cinza):
  - `185.199.108.153`
  - `185.199.109.153`
  - `185.199.110.153`
  - `185.199.111.153`
- **www** — um registro **CNAME**, em **DNS only**, apontando para `estevespauloluiz-sudo.github.io`

Como o domínio já está no Cloudflare, os nameservers já são deles; não há passo de troca de nameservers.

### Por que "DNS only" (nuvem cinza)

O GitHub emite o certificado HTTPS (Let's Encrypt) sozinho, mas só consegue validar
o domínio se o Cloudflare não estiver interceptando o tráfego. Com o proxy ligado
(nuvem laranja), a emissão falha. Deixe em "DNS only" até o certificado sair.

Se mais tarde quiser o cache/CDN do Cloudflare, pode religar o proxy, mas mantenha o
modo SSL em **Full** (nunca "Full (strict)"), senão o site passa a servir erro 526
quando o certificado de origem vencer. Para um site estático simples, o mais tranquilo
é deixar em "DNS only" e usar o HTTPS do próprio GitHub.

## 4. HTTPS

1. Volte a Settings → Pages e aguarde a verificação do domínio (de minutos a algumas horas).
2. Quando a caixa "Enforce HTTPS" ficar disponível, marque-a.

Atenção: `.dev` está na lista HSTS preload, então os navegadores só abrem o site por
HTTPS, sem versão http. Enquanto o certificado não for emitido, o site não abre — é
esperado; não há fallback. Se demorar ou não habilitar, quase sempre é o proxy do
Cloudflare ligado em algum registro: volte para "DNS only".

## Publicação incremental (próximas levas)

O site é gerado por `build_site.py`, que tem um controle `PUBLISHED`. Só o que está
nesse conjunto é escrito e aparece em menus, cartões e rodapé — o resto não vai ao ar
e não deixa link quebrado.

Tokens possíveis: `"pesquisa"`, `"publicacoes"`, `"ensino"`, `"politicas"`, o slug de
uma área (ex.: `"brics.html"`) e o slug de um curso (ex.: `"curso-lappis.html"`).

Para liberar uma parte: adicione o token a `PUBLISHED`, rode `python3 build_site.py`,
gere um novo pacote com os arquivos publicados e faça um novo commit/push. (Posso
fazer isso a cada liberação sua.)
