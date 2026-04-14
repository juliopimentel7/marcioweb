# FutPythonTrader Web

Interface web para visualização de jogos do dia e odds de futebol, consumindo a API [futpythontrader.com](https://api.futpythontrader.com/api/). Permite filtrar jogos por fonte de dados e data, e acessar as odds detalhadas de cada partida.

## Capturas de Tela

| Jogos do Dia | Odds do Jogo |
|---|---|
| ![Jogos do Dia](public/Captura%20de%20tela%202026-04-14%20074112.png) | ![Odds](public/Captura%20de%20tela%202026-04-14%20074128.png) |

## Arquitetura

![Diagrama de Arquitetura](public/ARQ.png)

A aplicação é composta por duas rotas principais que consomem a API externa via autenticação por token:

- **`/`** — Lista os jogos do dia filtrados por fonte e data
- **`/jogo/[id]`** — Exibe as odds detalhadas de um jogo específico

O fluxo é: o cliente requisita uma rota → o servidor Next.js busca os dados na API externa → renderiza os componentes React com os dados recebidos. As rotas contam com skeletons de carregamento (`loading.tsx`) enquanto os dados são buscados.

## Tecnologias

| Tecnologia | Versão | Uso |
|---|---|---|
| [Next.js](https://nextjs.org/) | 16.2 | Framework React com App Router e SSR |
| [React](https://react.dev/) | 19 | Biblioteca de UI |
| [TypeScript](https://www.typescriptlang.org/) | 5 | Tipagem estática |
| [Tailwind CSS](https://tailwindcss.com/) | 4 | Estilização utilitária |
| [pnpm](https://pnpm.io/) | — | Gerenciador de pacotes |

## Pré-requisitos

- [Node.js](https://nodejs.org/) >= 18
- [pnpm](https://pnpm.io/installation) >= 8

```bash
# Verificar versões instaladas
node -v
pnpm -v
```

## Instalação

```bash
# Clonar o repositório
git clone <url-do-repositorio>
cd marcioweb

# Instalar as dependências
pnpm install
```

## Uso

### Desenvolvimento

```bash
pnpm dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

### Build de produção

```bash
# Gerar o build
pnpm build

# Iniciar em modo de produção
pnpm start
```

### Linting

```bash
pnpm lint
```

## Estrutura do Projeto

```
marcioweb/
├── app/
│   ├── Components/
│   │   ├── AppShell.tsx        # Layout principal com contexto de sidebar responsiva
│   │   ├── Jogos.tsx           # Grid de cards com os jogos do dia
│   │   └── Sidebar.tsx         # Filtros de fonte e data
│   ├── jogo/
│   │   └── [id]/
│   │       ├── page.tsx        # Página de odds detalhadas do jogo
│   │       └── loading.tsx     # Skeleton de carregamento da página de odds
│   ├── lib/
│   │   └── api/
│   │       └── futpythontrader.ts  # Cliente HTTP da API externa
│   ├── favicon.ico
│   ├── globals.css             # Estilos globais (Tailwind base)
│   ├── layout.tsx              # Layout raiz da aplicação
│   ├── loading.tsx             # Skeleton de carregamento da página principal
│   └── page.tsx                # Página principal — jogos do dia
├── public/                     # Assets estáticos
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## Rotas

| Rota | Descrição |
|---|---|
| `/` | Lista os jogos do dia. Aceita query params `fonte` e `data` |
| `/jogo/[id]` | Exibe as odds de um jogo. Recebe `id`, `fonte` e `data` via query params |

### Query params disponíveis

| Param | Valores aceitos | Padrão |
|---|---|---|
| `fonte` | `footystats`, `betfair`, `bet365` | `footystats` |
| `data` | Data no formato `YYYY-MM-DD` | Data atual |

**Exemplo:** `/?fonte=betfair&data=2026-04-14`
