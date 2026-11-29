# Hello World com Node.js, Docker e GitHub Actions

Aplicação da disciplina de DevOps. A rota `/` do servidor Node.js exibe **Hello World**. O pipeline testa o servidor, executa o contêiner e publica como página estática a resposta HTML que o contêiner gerou.

[Abrir o Hello World publicado](https://rafinharltp.github.io/hello-world-devops/) · [Ver execuções do workflow](https://github.com/rafinharltp/hello-world-devops/actions/workflows/ci-deploy.yml)

## Executar com Node.js

Com Node.js 24, execute na pasta do projeto:

```bash
npm test
npm start
```

Abra [http://localhost:3000](http://localhost:3000). A aplicação usa os módulos nativos do Node.js e dispensa a instalação de dependências.

## Executar com Docker

```bash
docker build -t hello-world-devops .
docker run --rm -p 3000:3000 hello-world-devops
```

Abra [http://localhost:3000](http://localhost:3000).

## Publicar no GitHub

1. Envie todos os arquivos, incluindo `.github/workflows/ci-deploy.yml`, para a branch `main` de um repositório GitHub.
2. Em **Settings → Pages → Build and deployment → Source**, selecione **GitHub Actions**.
3. Em **Actions → CI e deploy**, clique em **Run workflow** e selecione `main` para fazer a primeira publicação. Os próximos pushes em `main` também disparam o deploy.
4. Abra o endereço exibido no job **Publicar no GitHub Pages**.

Ao abrir um pull request para `main`, o pipeline roda os testes e verifica se a imagem funciona. A publicação depende desse resultado e só acontece em `main`. No GitHub Pages, o navegador recebe o HTML produzido pelo contêiner durante a execução do pipeline. O servidor Node.js roda localmente ou dentro do contêiner.
