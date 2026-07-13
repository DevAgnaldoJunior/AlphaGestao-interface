# Alpha Gestão Interface

Interface web do **Alpha Gestão**, uma aplicação de gestão financeira pessoal para autenticação de usuários, cadastro, importação de faturas, controle de transações e visualização de análises financeiras.

---

## 1. O que o projeto faz

O frontend do Alpha Gestão fornece a experiência visual e interativa da aplicação.

A interface permite que o usuário:

- crie uma conta;
- aceite os Termos de Uso e declare ciência do Aviso de Privacidade;
- realize login;
- acesse uma área privada protegida;
- visualize um dashboard financeiro;
- importe e consulte faturas;
- visualize detalhes de faturas;
- exclua faturas;
- liste, filtre, cadastre, edite e exclua transações;
- utilize a aplicação em telas desktop, tablet e mobile.

A interface consome a API backend do Alpha Gestão por meio de requisições HTTP.

---

## 2. Tecnologias utilizadas

Principais tecnologias do frontend:

- **Angular**
- **TypeScript**
- **HTML**
- **CSS**
- **Angular Router**
- **Angular HttpClient**
- **Angular Forms**
- **Interceptors HTTP**
- **Route Guards**
- **LocalStorage**

Finalidade das principais tecnologias:

| Tecnologia | Uso |
|---|---|
| Angular | Framework principal da interface |
| TypeScript | Tipagem e desenvolvimento da aplicação |
| Angular Router | Controle de rotas públicas e privadas |
| HttpClient | Comunicação com a API |
| FormsModule | Formulários de login, cadastro e transações |
| Guards | Proteção de rotas |
| Interceptor | Inclusão automática do token JWT |
| LocalStorage | Persistência local do token e usuário |

---

## 3. Requisitos

Antes de executar o projeto, verifique se possui:

- Node.js instalado;
- npm instalado;
- Angular CLI disponível via `npx ng`;
- API backend do Alpha Gestão em execução.

Versões recomendadas:

```text
Node.js 20+
npm 10+
Angular 17+
```

---

## 4. Como instalar e executar

### 4.1. Clonar o repositório

```bash
git clone <url-do-repositorio>
cd alpha-interface
```

### 4.2. Instalar dependências

```bash
npm install
```

### 4.3. Executar em ambiente de desenvolvimento

```bash
npx ng serve
```

A aplicação ficará disponível em:

```text
http://localhost:4200
```

---

## 5. Configuração de ambiente

Os arquivos de ambiente ficam em:

```text
src/environments/
├── environment.ts
└── environment.development.ts
```

### 5.1. Ambiente de desenvolvimento

Arquivo:

```text
src/environments/environment.development.ts
```

Exemplo:

```typescript
export const environment = {
  apiUrl: 'http://127.0.0.1:8000/api/v1'
};
```

### 5.2. Ambiente de produção

Arquivo:

```text
src/environments/environment.ts
```

Exemplo:

```typescript
export const environment = {
  apiUrl: '/api/v1'
};
```

A propriedade `apiUrl` define o endereço base da API consumida pelo frontend.

---

## 6. Como usar a aplicação

### 6.1. Cadastro

Acesse:

```text
/register
```

Preencha:

- nome;
- e-mail;
- senha;
- confirmação de senha.

Para concluir o cadastro, é obrigatório marcar o aceite:

```text
Li e aceito os Termos de Uso e declaro que li o Aviso de Privacidade.
```

O botão de cadastro permanece desabilitado até que o aceite seja marcado.

Após o cadastro, o usuário é redirecionado para a tela de login.

---

### 6.2. Login

Acesse:

```text
/login
```

Informe:

- e-mail;
- senha.

Após autenticação bem-sucedida, o usuário é redirecionado para:

```text
/dashboard
```

O token JWT retornado pela API é salvo no navegador e utilizado automaticamente nas próximas requisições.

---

### 6.3. Dashboard

Acesse:

```text
/dashboard
```

O dashboard apresenta:

- total gasto;
- gasto líquido;
- quantidade de compras;
- ticket médio;
- maior compra;
- distribuição por categoria;
- distribuição por cartão;
- ranking de estabelecimentos;
- insights financeiros.

Também existe um botão visual de recurso Pro:

```text
Gerar insights com IA
```

Esse botão é fictício e não executa ação atualmente.

---

### 6.4. Faturas

Acesse:

```text
/invoices
```

Funcionalidades disponíveis:

- importar fatura;
- listar faturas importadas;
- visualizar detalhes;
- excluir fatura;
- acessar transações vinculadas a uma fatura.

---

### 6.5. Transações

Acesse:

```text
/transactions
```

Funcionalidades disponíveis:

- listar transações;
- filtrar por data, cartão, categoria e tipo;
- cadastrar lançamento avulso;
- editar transação;
- excluir transação.

---

## 7. Estrutura resumida das pastas

Estrutura principal:

```text
alpha-interface/
├── public/
│   └── carrosel/
│       ├── imagem1.jpg
│       ├── imagem2.jpg
│       └── imagem3.jpg
│
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── guards/
│   │   │   ├── interceptors/
│   │   │   ├── models/
│   │   │   └── services/
│   │   │
│   │   ├── layout/
│   │   │   ├── auth-layout/
│   │   │   ├── header/
│   │   │   ├── main-layout/
│   │   │   └── sidebar/
│   │   │
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   │   ├── login/
│   │   │   │   └── register/
│   │   │   │
│   │   │   ├── dashboard/
│   │   │   ├── invoices/
│   │   │   └── transactions/
│   │   │
│   │   ├── shared/
│   │   │   └── components/
│   │   │
│   │   ├── app.component.*
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   │
│   ├── environments/
│   │   ├── environment.ts
│   │   └── environment.development.ts
│   │
│   ├── main.ts
│   └── styles.css
│
├── angular.json
├── package.json
├── package-lock.json
└── README.md
```

---

## 8. Responsabilidade das principais pastas

### public

Contém arquivos públicos servidos diretamente pela aplicação.

Uso atual:

```text
public/carrosel/
```

Armazena as imagens usadas no carrossel da tela de autenticação.

---

### src/app/core

Contém recursos centrais e reutilizáveis da aplicação.

Subpastas:

- `models`: interfaces TypeScript usadas para tipar dados da API;
- `services`: classes responsáveis por comunicação HTTP;
- `guards`: regras de proteção de rotas;
- `interceptors`: interceptadores HTTP globais.

---

### src/app/layout

Contém componentes estruturais da aplicação.

Componentes principais:

- `auth-layout`: layout das telas públicas de login e cadastro;
- `main-layout`: layout da área autenticada;
- `header`: cabeçalho da área privada;
- `sidebar`: menu lateral da área privada.

---

### src/app/pages

Contém as páginas principais da aplicação.

Páginas:

- `auth/login`: tela de login;
- `auth/register`: tela de cadastro;
- `dashboard`: visão analítica financeira;
- `invoices`: gestão de faturas;
- `transactions`: gestão de transações.

---

### src/app/shared

Contém componentes reutilizáveis entre diferentes páginas.

Exemplos possíveis:

- modais;
- cards;
- componentes de confirmação;
- componentes visuais genéricos.

---

### src/environments

Contém as configurações de ambiente da aplicação.

A principal configuração é a URL base da API.

---

## 9. Rotas da aplicação

Arquivo:

```text
src/app/app.routes.ts
```

Rotas públicas:

| Rota | Componente | Descrição |
|---|---|---|
| /login | LoginComponent | Login do usuário |
| /register | RegisterComponent | Cadastro de usuário |

Rotas privadas:

| Rota | Componente | Descrição |
|---|---|---|
| /dashboard | DashboardComponent | Dashboard financeiro |
| /transactions | TransactionsComponent | Gestão de transações |
| /invoices | InvoicesComponent | Gestão de faturas |

As rotas privadas usam `authGuard`.

As rotas públicas usam `guestGuard`.

---

## 10. Autenticação

A autenticação utiliza JWT.

Fluxo:

1. Usuário informa e-mail e senha.
2. Frontend envia os dados para a API.
3. API retorna um token JWT.
4. Frontend salva o token em `localStorage`.
5. Interceptor adiciona o token nas requisições privadas.
6. Guards controlam o acesso às rotas.

Chaves usadas no `localStorage`:

```text
alpha_access_token
alpha_user
```

---

## 11. Guards

### authGuard

Protege rotas privadas.

Regra:

- se o usuário estiver autenticado, permite acesso;
- se não estiver autenticado, redireciona para `/login`.

### guestGuard

Protege rotas públicas contra usuários logados.

Regra:

- se o usuário não estiver autenticado, permite acesso;
- se estiver autenticado, redireciona para `/dashboard`.

---

## 12. Interceptor HTTP

Arquivo:

```text
src/app/core/interceptors/auth.interceptor.ts
```

Responsabilidades:

- buscar o token salvo no AuthService;
- adicionar o header `Authorization`;
- tratar erro 401;
- redirecionar o usuário para login quando a sessão for inválida.

Header enviado:

```http
Authorization: Bearer <token>
```

---

## 13. Services

### AuthService

Arquivo:

```text
src/app/core/services/auth.service.ts
```

Responsabilidades:

- login;
- cadastro;
- consulta de usuário autenticado;
- salvar sessão;
- recuperar token;
- recuperar usuário;
- verificar autenticação;
- logout.

---

### DashboardService

Arquivo:

```text
src/app/core/services/dashboard.service.ts
```

Responsabilidades:

- buscar dados do dashboard;
- enviar filtros opcionais para a API.

---

### TransactionsService

Arquivo:

```text
src/app/core/services/transactions.service.ts
```

Responsabilidades:

- listar transações;
- buscar opções de filtros;
- cadastrar transação manual;
- editar transação;
- excluir transação.

---

### InvoicesService

Arquivo:

```text
src/app/core/services/invoices.service.ts
```

Responsabilidades:

- listar faturas;
- buscar detalhes de uma fatura;
- importar fatura;
- excluir fatura.

---

## 14. Models

Os models ficam em:

```text
src/app/core/models/
```

Arquivos principais:

- `auth.model.ts`;
- `dashboard.model.ts`;
- `transaction.model.ts`;
- `invoice.model.ts`.

Objetivo:

- padronizar contratos de dados;
- evitar uso excessivo de `any`;
- facilitar manutenção;
- melhorar autocomplete e segurança de tipos.

---

## 15. Layout público

O layout público é usado nas páginas:

- `/login`;
- `/register`.

Componente:

```text
src/app/layout/auth-layout/
```

Características:

- não exibe sidebar;
- não exibe header da área autenticada;
- possui painel visual com carrossel;
- renderiza o conteúdo por meio de `router-outlet`.

As imagens do carrossel devem estar em:

```text
public/carrosel/
```

Exemplo de uso no código:

```typescript
src: '/carrosel/imagem1.jpg'
```

---

## 16. Layout privado

O layout privado é usado nas páginas:

- `/dashboard`;
- `/transactions`;
- `/invoices`.

Componente:

```text
src/app/layout/main-layout/
```

Características:

- exibe Header;
- exibe Sidebar;
- renderiza conteúdo privado;
- controla o menu lateral em telas menores.

---

## 17. Header

Componente:

```text
src/app/layout/header/
```

Responsabilidades:

- exibir nome da aplicação;
- exibir usuário logado;
- exibir botão de logout;
- exibir botão hambúrguer em telas menores;
- emitir evento para abrir ou fechar a Sidebar.

---

## 18. Sidebar

Componente:

```text
src/app/layout/sidebar/
```

Responsabilidades:

- exibir navegação principal;
- destacar rota ativa;
- fechar automaticamente após navegação em telas menores.

Itens do menu:

- Dashboard;
- Transações;
- Faturas.

---

## 19. Responsividade

A interface foi pensada para funcionar em:

- desktop;
- tablet;
- mobile.

Comportamento em desktop:

- sidebar fixa;
- header completo;
- layout em múltiplas colunas quando aplicável.

Comportamento em telas menores:

- sidebar oculta;
- botão hambúrguer visível;
- menu lateral deslizante;
- overlay para fechar o menu;
- cards e filtros adaptados para menos colunas.

---

## 20. Estilização

A aplicação utiliza CSS organizado por componente e variáveis globais.

Arquivo global:

```text
src/styles.css
```

Principais variáveis:

```css
--color-primary
--color-primary-hover
--color-primary-soft
--color-background
--color-surface
--color-sidebar
--color-text-primary
--color-text-secondary
--color-border
--shadow-card
--sidebar-width
```

Essa abordagem mantém consistência visual e facilita ajustes futuros.

---

## 21. Build de produção

Para gerar build de produção:

```bash
npx ng build
```

Os arquivos finais serão gerados em:

```text
dist/
```

---

## 22. Comandos úteis

Instalar dependências:

```bash
npm install
```

Executar em desenvolvimento:

```bash
npx ng serve
```

Gerar componente:

```bash
npx ng generate component caminho/do/componente
```

Gerar build:

```bash
npx ng build
```

Rodar testes, se configurados:

```bash
npx ng test
```

---

## 23. Boas práticas adotadas

- Separação entre layout público e privado.
- `AppComponent` neutro, contendo apenas `router-outlet`.
- Services centralizam comunicação com a API.
- Models tipam os contratos de dados.
- Guards protegem rotas.
- Interceptor aplica autenticação automaticamente.
- Componentes são organizados por domínio.
- Estilos ficam próximos dos componentes.
- Interface responsiva para desktop e mobile.
- Evita valores fixos nos filtros sempre que possível.

---

## 24. Pontos de atenção

- O backend precisa estar em execução para que login, cadastro e dados financeiros funcionem.
- A variável `apiUrl` deve apontar para a API correta.
- O botão de IA Pro no dashboard é apenas visual.
- Os links de Termos de Uso e Aviso de Privacidade ainda precisam apontar para documentos ou páginas reais.
- O isolamento completo de dados por usuário depende da implementação integrada entre frontend e backend.

---

## 25. Próximas melhorias recomendadas

- Implementar isolamento completo dos dados por usuário.
- Criar páginas reais para Termos de Uso e Aviso de Privacidade.
- Criar modal para explicar o recurso Pro.
- Implementar navegação do Dashboard para Transações com filtros aplicados.
- Melhorar tratamento global de erros.
- Exibir aviso visual de sessão expirada.
- Adicionar testes unitários para services, guards e componentes principais.
- Criar ambiente de produção com configuração própria.

---

## 26. Licença

Definir a licença conforme a estratégia do projeto.

Opções comuns:

- MIT;
- Apache 2.0;
- Proprietária.

---

## 27. Autor

Projeto desenvolvido como interface web da aplicação Alpha Gestão.
