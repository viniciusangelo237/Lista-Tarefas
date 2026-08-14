# 📋 FlowTask - Gerenciador Inteligente de Tarefas

<p align="center">
  <strong>Uma aplicação moderna, ágil e elegante para organização pessoal e de equipes com persistência híbrida (LocalStorage & Supabase).</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-5.7.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-6.2.0-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Supabase-Supported-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
</p>

---

## ✨ Funcionalidades Principais

- **⚡ Gestão Completa de Tarefas (CRUD)**: Criação, edição rápida, exclusão e conclusão de tarefas.
- **🏷️ Categorização e Prioridades**:
  - Filtre por categorias: Trabalho, Estudos, Pessoal, Finanças, Saúde e Outros.
  - Prioridades visuais com badges dinâmicos (Alta, Média, Baixa).
- **🔍 Busca e Filtros Inteligentes**:
  - Busca textual em tempo real por título e descrição.
  - Filtros por status (Todas, Pendentes, Concluídas).
  - Ordenação dinâmica (Data de vencimento, Prioridade, Data de criação, Título).
- **📊 Painel de Métricas em Tempo Real**: Total de tarefas, taxa de conclusão, tarefas pendentes e atrasadas.
- **💾 Persistência Híbrida & Flexível**:
  - **Modo Local (Offline First)**: Armazenamento automático no `LocalStorage` do navegador por padrão.
  - **Modo Nuvem (Supabase)**: Integração pronta para sincronização em nuvem via PostgreSQL/Supabase com Row Level Security (RLS).
- **🎉 Feedback Visual & Micro-interações**: Efeito de celebração com confetes (`canvas-confetti`) ao completar todas as tarefas.
- **🎨 Interface Moderna**: Glassmorphism, paleta de cores balanceada, design responsivo e componentes acessíveis com Lucide Icons.

---

## 🛠️ Tecnologias Utilizadas

- **Frontend**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Estilização**: [Tailwind CSS](https://tailwindcss.com/) + PostCSS + Autoprefixer
- **Backend / Database (Opcional)**: [Supabase](https://supabase.com/) (`@supabase/supabase-js`)
- **Ícones**: [Lucide React](https://lucide.dev/)
- **Utilitários**: `clsx`, `tailwind-merge`, `date-fns`, `canvas-confetti`

---

## 🚀 Como Executar o Projeto

### Pré-requisitos
- [Node.js](https://nodejs.org/) (versão 18 ou superior recomendada)
- Gerenciador de pacotes: `npm`, `yarn` ou `pnpm`

### 1. Clonar o Repositório
```bash
git clone https://github.com/viniciusangelo237/Lista-Tarefas.git
cd Lista-Tarefas
```

### 2. Instalar Dependências
```bash
npm install
```

### 3. Configurar Variáveis de Ambiente (Opcional)
Por padrão, a aplicação funciona imediatamente em **modo offline** usando `LocalStorage`.

Caso queira habilitar a sincronização na nuvem com o **Supabase**:
1. Duplique o arquivo `.env.example` para `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Preencha com as credenciais do seu projeto Supabase:
   ```env
   VITE_SUPABASE_URL=https://seu-projeto.supabase.co
   VITE_SUPABASE_ANON_KEY=sua-chave-anon-aqui
   ```
3. Execute o script SQL localizado em [`supabase/schema.sql`](supabase/schema.sql) no SQL Editor do seu console Supabase para criar a estrutura da tabela e políticas de segurança.

### 4. Executar em Ambiente de Desenvolvimento
```bash
npm run dev
```
Acesse a aplicação no navegador em `http://localhost:5173`.

### 5. Compilar para Produção (Build)
```bash
npm run build
```
Os arquivos otimizados para produção serão gerados no diretório `dist/`.

---

## 📂 Estrutura do Projeto

```plaintext
Lista-Tarefas/
├── .env.example              # Exemplo de configuração de variáveis de ambiente
├── .gitignore                # Arquivos e diretórios ignorados pelo Git
├── index.html                # Ponto de entrada HTML
├── package.json              # Dependências e scripts do projeto
├── postcss.config.js         # Configurações do PostCSS
├── tailwind.config.js        # Configurações do Tailwind CSS
├── tsconfig.json             # Configurações do TypeScript
├── vite.config.ts            # Configurações do Vite
├── public/                   # Recursos públicos estáticos
├── supabase/
│   └── schema.sql            # Script de inicialização da tabela e RLS no Supabase
└── src/
    ├── components/           # Componentes modulares da interface
    │   ├── common/           # Componentes reutilizáveis (Header, Stats, etc.)
    │   ├── filters/          # Barra de busca e filtros
    │   └── tasks/            # Lista de tarefas, cards e modal de criação/edição
    ├── data/                 # Dados iniciais e mock padrão
    ├── hooks/                # Custom React Hooks (ex: useTasks)
    ├── services/             # Camada de serviços (LocalStorage & Supabase Client)
    ├── types/                # Definições de tipos TypeScript
    ├── utils/                # Funções utilitárias e formatadores
    ├── App.tsx               # Componente raiz da aplicação
    ├── main.tsx              # Ponto de entrada React
    └── index.css             # Estilos globais e diretivas Tailwind
```

---

## 📜 Scripts Disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor local de desenvolvimento com Vite |
| `npm run build` | Compila o TypeScript e gera o bundle de produção em `dist/` |
| `npm run preview` | Pré-visualiza localmente a build de produção |

---

## 👤 Autor

Desenvolvido por **[Vinicius Angelo](https://github.com/viniciusangelo237)**.

---

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).
