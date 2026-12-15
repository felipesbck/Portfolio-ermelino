# Portfólio médico

Template responsivo em HTML, CSS e JavaScript para GitHub Pages. O exemplo usa um profissional fictício e um retrato gerado por IA.

## Personalização

1. Edite `config.js` com nome, especialidade, cidade, registro profissional, apresentação, formação e áreas de atuação reais.
2. Substitua `assets/portrait.svg` pela fotografia autorizada do profissional ou altere o caminho em `config.js`. Atualize também `portraitAlt`.
3. Preencha `whatsapp` com país, DDD e número, somente dígitos, e/ou `email`. Sem contato configurado, o botão abre uma mensagem de demonstração.
4. Atualize o endereço e informe `mapUrl` com o link HTTPS do mapa, se desejar.
5. Ajuste o título estático e a descrição em `index.html` para buscadores. Revise também os rótulos de gênero e especialidade presentes no HTML.
6. Altere as cores em `:root` de `styles.css` e o símbolo em `assets/mark.svg`.

Confirme registros e títulos com o profissional e revise as regras de publicidade médica aplicáveis antes de publicar. Os dados e o retrato deste exemplo são ilustrativos.

## Executar

Abra `index.html` no navegador ou execute `python3 -m http.server 8000` na pasta do projeto e acesse http://localhost:8000.

## Publicar

No GitHub, abra **Settings → Pages**, selecione **Deploy from a branch**, escolha `main` e `/ (root)` e salve. A URL esperada é `https://felipesbck.github.io/Portfolio-ermelino/`.

As fontes externas são opcionais. O site utiliza fontes locais de fallback se elas não estiverem disponíveis. O template não envia formulários nem armazena dados de pacientes.
