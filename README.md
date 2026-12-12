# Site Nuclio Sistemas — nucliosistemas.com.br

Site institucional da Nuclio: uma página estática (HTML + CSS), sem build e sem dependências.

```
index.html        a página
styles.css        cores, fontes e layout (inclui a versão de celular)
assets/
  favicon.ico          ícone da aba
  simbolo.svg          símbolo da Nuclio (ícone da aba em navegadores modernos)
  apple-touch-icon.png ícone ao salvar o site na tela do iPhone
  og-image.png         imagem que aparece ao compartilhar o link (WhatsApp, Instagram etc.)
```

## Antes de publicar

1. **WhatsApp:** em `index.html`, troque `55SEUNUMERO` pelo número com DDI e DDD, só dígitos (ex.: `5551999998888`). Aparece em **3 lugares**: "Me avise no lançamento" (Nuclio Auto), o cartão "Qual nicho vem depois?" e "Chamar no WhatsApp".
2. **Nuclio Onco:** o botão leva à página de vendas (`painel-dono-three.vercel.app/planos`), que já tem o acesso dos clientes. Troque quando o endereço definitivo existir.

## Ver no computador

Abra uma pasta com os arquivos no terminal e rode:

```
python3 -m http.server 8000
```

Depois acesse http://localhost:8000

## Publicar (GitHub + Vercel)

1. Crie um repositório no GitHub da marca e suba estes arquivos.
2. Na Vercel da marca: **Add New → Project**, importe o repositório.
   - Framework Preset: **Other**
   - Build Command e Output Directory: deixe em branco
3. Em **Settings → Domains**, adicione `nucliosistemas.com.br` e `www.nucliosistemas.com.br`.
4. No **Registro.br** (painel do domínio → DNS), crie os registros que a Vercel mostrar na tela de domínios. Normalmente são:
   - tipo **A**, nome vazio (raiz), apontando para o IP que a Vercel indicar
   - tipo **CNAME**, nome `www`, apontando para o endereço que a Vercel indicar
5. A propagação leva de minutos a algumas horas. O HTTPS a Vercel ativa sozinha.

A cada novo `git push`, a Vercel publica a versão nova automaticamente.

## Marca

Cores, fontes, logo e tom de voz estão no projeto **Nuclio** (documentos `claude/marca-nuclio.md` e `claude/site-nuclio-plano.md`).
