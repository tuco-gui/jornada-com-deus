# Jornada com Deus

Aplicativo estático e simples para devocional infantil/familiar, com:

- Cadastro local da criança: nome, idade, login e senha simples.
- Cadastro de tempo de igreja para ajustar maturidade e evitar uma trilha sempre básica.
- Trilha por idade inspirada no material `Educação Bíblica: ensino certo à idade certa`.
- Devocional da manhã, versículo do almoço e devocional da noite.
- Rotação contextual de temas, sem seguir sempre de Gênesis a Apocalipse.
- Conteúdos sobre casa, escola, igreja, amizades, obediência, corpo, cultura e escolhas cristãs.
- Progresso, pontos, sequência e anotações salvos no navegador.
- Configurações para alterar nome, apelido, idade, tempo de igreja, login, senha, palavra de recuperação e foto local.
- Botão de sair e login de retorno com recuperação simples de senha.

## Como usar hoje

Abra o arquivo `index.html` no navegador.

## Como publicar de forma rápida

### Opção 1: Netlify Drop

1. Entre em https://app.netlify.com/drop.
2. Arraste esta pasta inteira para a tela.
3. O Netlify cria um link público na hora.

### Opção 2: Vercel

1. Crie um repositório no GitHub com estes arquivos.
2. Entre em https://vercel.com/new.
3. Importe o repositório.
4. Use as configurações padrão. Como é um site estático, não precisa de build.

### Opção 3: GitHub Pages

1. Crie um repositório no GitHub.
2. Envie os arquivos `index.html`, `styles.css`, `app.js` e `README.md`.
3. No repositório, abra `Settings` > `Pages`.
4. Em `Build and deployment`, escolha `Deploy from a branch`.
5. Selecione a branch `main` e a pasta `/root`.
6. Salve. O GitHub vai criar uma URL pública em alguns minutos.

## Observação sobre login

Este app não tem backend. O login, a senha e a recuperação são locais, apenas para personalizar a experiência no navegador usado pela criança. Para contas reais, sincronização entre aparelhos ou senha segura, será necessário adicionar autenticação e banco de dados.
