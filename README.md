# Curso.dev IA

Implementação do tabnews.com.br para o curso.dev utilizando agentes de IA

## Executar localmente

```powershell
npm.cmd install
npm.cmd run dev
```

Acesse http://localhost:3000.

## Gerar e executar o build

```powershell
npm.cmd run build
npm.cmd run start
```

## Qualidade de código

```powershell
npm.cmd run lint
npm.cmd run format
npm.cmd run format:check
```

Ao fazer um commit, o Husky executa o ESLint nos arquivos JavaScript preparados e o Prettier nos arquivos preparados que ele suporta. O lint-staged adiciona ao commit as correções de formatação feitas pelo Prettier.
