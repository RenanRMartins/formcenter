# FormCenter

Plataforma para criação e gerenciamento de formulários online com interface drag-and-drop intuitiva.

## 🚀 Funcionalidades

- ✅ **Criação de Formulários**: Interface drag-and-drop para criar formulários personalizados
- ✅ **7 Tipos de Campos**: Texto, Email, Número, Textarea, Select, Radio, Checkbox
- ✅ **Visualização Pública**: Formulários públicos com validação em tempo real
- ✅ **Dashboard Completo**: Gerenciamento de formulários e visualização de respostas
- ✅ **Autenticação Robusta**: Login com email, Google e GitHub via Clerk
- ✅ **Exportação de Dados**: Exportação de respostas para CSV
- ✅ **Interface Responsiva**: Design moderno e adaptável a todos os dispositivos
- ✅ **Validação Avançada**: Validação de campos obrigatórios e tipos específicos

## 🛠️ Tecnologias

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: SQLite (desenvolvimento) / PostgreSQL (produção)
- **ORM**: Prisma
- **Drag & Drop**: @dnd-kit
- **Validação**: React Hook Form + Zod
- **Autenticação**: Clerk (email, Google, GitHub)

## 📋 Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- Conta no Clerk (para autenticação)

## 🚀 Como Executar

### 1. Instalar Dependências

```bash
npm install
```

### 2. Configurar Banco de Dados

```bash
npx prisma migrate dev
npm run db:seed
```

### 3. Configurar Clerk (Autenticação)

1. Acesse [https://dashboard.clerk.com](https://dashboard.clerk.com)
2. Crie uma nova aplicação
3. Configure os provedores de autenticação (Email, Google, GitHub)
4. Copie as chaves de API

### 4. Configurar Variáveis de Ambiente

Crie um arquivo `.env.local` com:

```env
# Clerk Authentication (OBRIGATÓRIO)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."

# Database (opcional - usa SQLite por padrão)
DATABASE_URL="file:./dev.db"

# Para produção com PostgreSQL
# DATABASE_URL="postgresql://user:password@localhost:5432/formcenter"
```

### 5. Executar o Projeto

```bash
npm run dev
```

### 6. Acessar

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🔐 Configuração de Autenticação

### Email/Senha
- Configurado automaticamente pelo Clerk
- Usuários podem se registrar e fazer login

### Google OAuth
1. No dashboard do Clerk, vá em "User & Authentication" > "Social Connections"
2. Ative o Google Provider
3. Configure as credenciais do Google Cloud Console

### GitHub OAuth
1. No dashboard do Clerk, vá em "User & Authentication" > "Social Connections"
2. Ative o GitHub Provider
3. Configure as credenciais do GitHub OAuth App

## 📁 Estrutura do Projeto

```
src/
├── app/                    # App Router do Next.js
│   ├── api/               # API Routes
│   ├── sign-in/           # Páginas de login (Clerk)
│   ├── sign-up/           # Páginas de registro (Clerk)
│   ├── dashboard/         # Dashboard do usuário
│   ├── form/              # Formulários públicos
│   └── page.tsx           # Página inicial
├── components/            # Componentes React
│   ├── form-builder/      # Componentes do builder drag-and-drop
│   └── ui/                # Componentes de UI reutilizáveis
├── lib/                   # Configurações e utilitários
└── types/                 # Definições de tipos TypeScript
```

## 🎯 Como Usar

### 1. Criar um Formulário
1. Faça login na plataforma
2. Clique em "Novo Formulário"
3. Use a interface drag-and-drop para adicionar campos
4. Configure as propriedades de cada campo
5. Salve o formulário

### 2. Publicar um Formulário
1. No dashboard, clique em "Publicar" no formulário desejado
2. Copie o link público do formulário
3. Compartilhe o link com seus usuários

### 3. Visualizar Respostas
1. No dashboard, clique em "Respostas" no formulário
2. Visualize todas as respostas coletadas
3. Exporte os dados para CSV se necessário

## 🔧 Scripts Disponíveis

- `npm run dev` - Executa o servidor de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run start` - Executa o servidor de produção
- `npm run db:seed` - Executa o seed do banco de dados
- `npm run lint` - Executa o linter
- `npm run type-check` - Verifica tipos TypeScript

## 🚀 Deploy

### Vercel (Recomendado)
1. Conecte seu repositório ao Vercel
2. Configure as variáveis de ambiente
3. Deploy automático a cada push

### Outras Plataformas
- Configure as variáveis de ambiente
- Use `npm run build` para gerar o build
- Configure o banco PostgreSQL para produção

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🆘 Suporte

Se você encontrar algum problema ou tiver dúvidas:

1. Verifique se todas as variáveis de ambiente estão configuradas
2. Certifique-se de que o banco de dados está configurado corretamente
3. Verifique se as chaves do Clerk estão válidas
4. Abra uma issue no repositório

---

**Desenvolvido com ❤️ usando Next.js 15 e Clerk**