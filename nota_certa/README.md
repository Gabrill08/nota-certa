# Projeto Incremental 2 — Nota Certa

Calculadora de notas feita com HTML, CSS e JavaScript puro. O projeto funciona como site estático, sem back-end próprio.

## Como executar
1. Extraia a pasta `nota_certa`.
2. Abra `index.html` no navegador.
3. Para testar todos os recursos de Clipboard e Share, prefira executar em `localhost` ou publicar via GitHub Pages (HTTPS).

## Personalização
- Coloque sua fotografia em `assets/minha-foto.jpg`.
- No `index.html`, substitua `https://SEU-LINK-DO-SITE-PESSOAL` pelo endereço publicado do seu Projeto Incremental 1.
- Se desejar, personalize textos, cores e informações.

## Como funciona o cálculo
- São consideradas três avaliações de mesmo peso.
- O usuário pode preencher apenas as notas já recebidas.
- A média atual é a média aritmética das notas informadas.
- A média necessária nas avaliações restantes é calculada para alcançar a meta escolhida.
- O histórico é salvo no `localStorage` do navegador.

**Atenção:** a ferramenta usa três avaliações com pesos iguais como regra simplificada. O estudante deve confirmar os critérios oficiais da sua instituição.

## Recursos implementados
1. JavaScript básico: variáveis, tipos, operadores, condicionais, loops, funções, arrays e objetos.
2. DOM e eventos: formulário, eventos de clique e atualização da interface sem recarregar a página.
3. Persistência: `localStorage` para guardar e excluir o histórico.
4. APIs: não foi necessária API externa, pois o cálculo usa somente os dados informados pelo estudante.
5. Assincronismo: `async/await` nas operações de Clipboard e Web Share, que são assíncronas.
6. Web APIs: Clipboard API e Web Share API, com alternativa quando o navegador não oferece compartilhamento.
7. Publicação: pronto para GitHub Pages; SEO básico e espaço reservado para futura publicidade.

## Publicar no GitHub Pages
1. Crie um repositório no GitHub.
2. Envie todos os arquivos e pastas mantendo a estrutura.
3. Abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha a branch `main` e a pasta `/ (root)`, depois salve.
6. Aguarde a publicação e teste o endereço gerado.

## Estrutura
- `index.html` — conteúdo e estrutura da página.
- `css/style.css` — aparência e responsividade.
- `js/script.js` — cálculos, eventos e persistência.
- `assets/` — fotografia pessoal.
