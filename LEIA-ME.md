# Site do Audax São Mateus — Guia rápido

## O que tem aqui
- `index.html` — estrutura das páginas (Início, História, Resultados, Calendário, Contato)
- `style.css` — cores, fontes e visual do site
- `dados.js` — **o único arquivo que você provavelmente vai precisar editar**
- `script.js` — o "motor" que lê `dados.js` e monta as páginas automaticamente

## Como editar o conteúdo (sem programar)
Abra `dados.js` em qualquer editor de texto (Bloco de Notas, VS Code, etc.):

- **Para adicionar um novo capítulo da história**: copie um dos blocos dentro de `historia: [ ... ]` e cole com o novo ano, título e texto.
- **Para lançar um resultado de jogo**: copie um bloco dentro de `jogos: [ ... ]`, coloque `status: "realizado"` e preencha `golsAudax` e `golsAdversario`.
- **Para marcar um jogo futuro no calendário**: use `status: "agendado"` e deixe `golsAudax` e `golsAdversario` como `null`.

Depois de editar e salvar, é só atualizar a página no navegador para ver a mudança — não precisa mexer em mais nada.

## Como colocar no ar com domínio próprio

**Passo 1 — Registrar o domínio**
No [registro.br](https://registro.br) (para `.com.br`) ou GoDaddy/Namecheap (para `.com`). Algo como `audaxsaomateus.com.br`.

**Passo 2 — Hospedar o site (grátis, já que é um site simples de HTML)**
Opção mais fácil: **Netlify** ou **Vercel**.
1. Crie uma conta gratuita em [netlify.com](https://netlify.com)
2. Arraste a pasta inteira deste site para a área de upload do Netlify ("Deploy manually")
3. Pronto — o site já fica no ar em um endereço tipo `nome-aleatorio.netlify.app`

**Passo 3 — Conectar seu domínio**
Dentro do Netlify: Site settings → Domain management → Add custom domain, cole o domínio que você registrou e siga as instruções de DNS (o próprio Netlify te mostra os registros para colar no registro.br).

Em poucas horas (às vezes minutos) o site já responde no seu domínio próprio, tipo `www.audaxsaomateus.com.br`.

## Próximos passos sugeridos
- Trocar as cores em `style.css` (linhas do `:root`) pelas cores oficiais do escudo, se forem diferentes das usadas aqui.
- Adicionar o escudo de verdade como imagem (posso ajudar a encaixar isso quando você tiver o arquivo).
- Criar uma seção de elenco/jogadores, se quiser — é só pedir.
