# 🚀 TechJobs - Sistema de Gestão de Recrutamento

> Plataforma administrativa completa para gerenciamento de vagas, candidatos, empresas e processos seletivos.

![Angular](https://img.shields.io/badge/Angular-17+-DD0031?style=flat&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?style=flat&logo=typescript)
![Standalone](https://img.shields.io/badge/Architecture-Standalone-green)
![License](https://img.shields.io/badge/License-MIT-blue)

## 📋 Sobre o Projeto

**TechJobs** é uma aplicação moderna e completa de gerenciamento de processos de recrutamento e seleção para empresas de tecnologia. O sistema oferece um dashboard administrativo rico em funcionalidades, com interface intuitiva e componentes reutilizáveis.

### ✨ Características Principais

- 🎯 **Gestão Completa**: Candidatos, Vagas, Empresas, Entrevistas
- 📊 **Analytics & Relatórios**: Métricas em tempo real e visualizações
- 🔔 **Sistema de Notificações**: Acompanhamento de eventos importantes
- 👤 **Gerenciamento de Perfil**: Configurações personalizadas
- 🎨 **UI/UX Moderna**: Design responsivo com animações fluidas
- ⚡ **Performance Otimizada**: Lazy Loading, OnPush, TrackBy
- 🔐 **Autenticação Completa**: Guards, Interceptors, Token JWT

---

## 🎯 Funcionalidades do Sistema

### 🏠 **Home**
- Dashboard de boas-vindas personalizado
- Cards de acesso rápido a todas as funcionalidades
- Estatísticas resumidas do sistema
- Guia de primeiros passos

### 📊 **Dashboard**
- **4 Cards de Métricas KPI**: Total, Aprovados, Pendentes, Rejeitados
- **Gráficos Analytics**: Visualizações de dados
- **Sistema de Loading States**: Skeletons animados
- Implementado com **Angular Signals** para reatividade granular

### 👥 **Candidatos**
- Tabela paginada e otimizada (5 itens/página)
- Busca em tempo real (nome ou cargo)
- Filtros por status com badges visuais
- **OnPush Change Detection** + **TrackBy** para performance
- Ações: Visualizar, Editar, Deletar

### 💼 **Vagas**
- Listagem completa de vagas disponíveis
- Skeleton de tabela para loading states
- Interface preparada para CRUD completo

### 🏢 **Empresas**
- Grid de cards de empresas parceiras
- Layout responsivo adaptativo
- Skeleton cards para carregamento

### 📅 **Entrevistas**
- Gerenciamento de agendamentos
- Visualização de calendário (em desenvolvimento)
- Lista de entrevistas pendentes e realizadas

### 📈 **Relatórios**
- Analytics do sistema
- Cards de métricas principais
- Gráficos e charts dinâmicos
- Exportação de dados (planejado)

### ⚙️ **Configurações**
- Personalização do sistema
- Preferências de usuário
- Configurações de privacidade e segurança

### 👤 **Meu Perfil**
- Edição de informações pessoais
- Upload de avatar
- Histórico de atividades

### 🔔 **Notificações**
- Central de notificações do sistema
- Marcação de lidas/não lidas
- Filtros por tipo de notificação

---

## 🛠️ Tecnologias Utilizadas

### Core
- **Angular 17.3+** - Framework SPA com Standalone Components
- **TypeScript 5.4+** - Linguagem tipada
- **RxJS 7.8+** - Programação reativa
- **Angular Signals** - Gerenciamento de estado moderno

### UI/UX
- **SCSS** - Pré-processador CSS
- **Lucide Angular** - Biblioteca de ícones SVG otimizados
- **CSS Grid & Flexbox** - Layouts responsivos
- **Animations** - Transições e loading states

### Arquitetura
- **Standalone Components** - Arquitetura moderna (sem NgModules)
- **Lazy Loading** - Carregamento sob demanda
- **Code Splitting** - Otimização de bundle
- **Dependency Injection** - Injeção de dependências

---

## 🏗️ Arquitetura do Projeto

```
techjobs/
├── src/
│   ├── app/
│   │   ├── core/                      # 🔒 Serviços singleton e guards
│   │   │   ├── guards/
│   │   │   │   └── auth.guard.ts     # Proteção de rotas
│   │   │   ├── interceptors/
│   │   │   │   └── auth.interceptor.ts # Interceptor HTTP
│   │   │   └── services/
│   │   │       ├── auth.service.ts    # Autenticação
│   │   │       └── api.service.ts     # Requisições HTTP
│   │   │
│   │   ├── features/                  # 📦 Módulos de funcionalidades
│   │   │   ├── login/                 # Tela de login
│   │   │   ├── home/                  # Dashboard inicial
│   │   │   ├── dashboard/             # Analytics e métricas
│   │   │   ├── candidates/            # Gestão de candidatos
│   │   │   │   └── store/             # State management (RxJS)
│   │   │   ├── jobs/                  # Gestão de vagas
│   │   │   ├── companies/             # Gestão de empresas
│   │   │   ├── interviews/            # Agendamento de entrevistas
│   │   │   ├── reports/               # Relatórios e analytics
│   │   │   ├── settings/              # Configurações
│   │   │   ├── profile/               # Perfil do usuário
│   │   │   └── notifications/         # Central de notificações
│   │   │
│   │   ├── shared/                    # 🔄 Componentes reutilizáveis
│   │   │   ├── components/
│   │   │   │   ├── app-layout/        # Layout com sidebar
│   │   │   │   ├── sidebar/           # Navegação lateral
│   │   │   │   ├── header/            # Cabeçalho
│   │   │   │   ├── card-stats/        # Cards de métricas
│   │   │   │   └── ui/
│   │   │   │       ├── input/         # Input customizado
│   │   │   │       ├── button/        # Botão customizado
│   │   │   │       ├── skeleton/      # Loading states
│   │   │   │       └── toaster/       # Notificações toast
│   │   │   └── pipes/
│   │   │       └── filter.pipe.ts     # Pipe de filtro
│   │   │
│   │   ├── models/                    # 📝 Interfaces e tipos
│   │   │   └── candidate.model.ts
│   │   │
│   │   ├── app.component.ts           # Componente raiz
│   │   ├── app.config.ts              # Configuração da aplicação
│   │   └── app.routes.ts              # Rotas principais
│   │
│   ├── assets/                        # Recursos estáticos
│   ├── styles.scss                    # Estilos globais
│   └── index.html
│
├── angular.json                       # Configuração Angular CLI
├── tsconfig.json                      # Configuração TypeScript
├── package.json                       # Dependências
└── README.md                          # Documentação
```

---

## 🚀 Como Executar o Projeto

### Pré-requisitos

- **Node.js** v18+ ([Download](https://nodejs.org/))
- **npm** v9+ (incluído com Node.js)
- **Angular CLI** v17+ (opcional, mas recomendado)

```bash
# Instalar Angular CLI globalmente (opcional)
npm install -g @angular/cli
```

### Instalação

1. **Clone o repositório**
```bash
git clone <repository-url>
cd techjobs
```

2. **Instale as dependências**
```bash
npm install
```

3. **Inicie o servidor de desenvolvimento**
```bash
npm start
# ou
ng serve
```

4. **Acesse a aplicação**
```
http://localhost:4200
```

### Scripts Disponíveis

```bash
npm start          # Inicia servidor dev na porta 4200
npm run build      # Build de produção
npm test           # Executa testes unitários
npm run lint       # Verificação de código
```

---

## 🔐 Autenticação

### Credenciais de Teste

```
Usuário: admin
Senha: admin123
```

### Fluxo de Autenticação

1. **Login** (`/login`)
   - Usuário insere credenciais
   - Sistema valida e gera token JWT (simulado)
   - Token armazenado no `localStorage`

2. **Proteção de Rotas**
   - `AuthGuard` verifica token antes de cada navegação
   - Rotas protegidas redirecionam para `/login` se não autenticado

3. **Interceptor HTTP**
   - `AuthInterceptor` adiciona token em todas requisições
   - Header: `Authorization: Bearer <token>`

4. **Logout**
   - Remove token do `localStorage`
   - Redireciona para tela de login

---

## 🗺️ Rotas da Aplicação

| Rota | Componente | Descrição | Protegida |
|------|-----------|-----------|-----------|
| `/login` | LoginComponent | Tela de autenticação | ❌ |
| `/home` | HomeComponent | Dashboard inicial | ✅ |
| `/dashboard` | DashboardComponent | Analytics e métricas | ✅ |
| `/candidates` | CandidatesComponent | Gestão de candidatos | ✅ |
| `/jobs` | JobsComponent | Listagem de vagas | ✅ |
| `/companies` | CompaniesComponent | Empresas parceiras | ✅ |
| `/interviews` | InterviewsComponent | Calendário de entrevistas | ✅ |
| `/reports` | ReportsComponent | Relatórios analíticos | ✅ |
| `/settings` | SettingsComponent | Configurações do sistema | ✅ |
| `/profile` | ProfileComponent | Perfil do usuário | ✅ |
| `/notifications` | NotificationsComponent | Central de notificações | ✅ |

---

## 🎨 Sistema de Componentes UI

### Skeleton Component

Sistema de loading states com **6 variantes**:

```typescript
// Variantes disponíveis
variant: 'text' | 'card' | 'table' | 'chart' | 'list' | 'avatar' | 'button'

// Exemplos de uso
<app-skeleton [variant]="'table'" [rows]="10"></app-skeleton>
<app-skeleton [variant]="'card'" [count]="4"></app-skeleton>
<app-skeleton [variant]="'chart'"></app-skeleton>
```

**Características:**
- ✨ Animações de shimmer suaves
- 🎯 Adaptação automática ao contexto
- 📏 Alturas aleatórias para charts (mais realista)
- 🔄 Componente 100% reutilizável

### AppLayout Component

Layout padrão com sidebar + header + conteúdo:

```html
<app-layout title="Título" subtitle="Subtítulo">
  <!-- Conteúdo da página -->
</app-layout>
```

### Sidebar Component

Navegação lateral fixa com:
- 🎨 Ícones Lucide Angular
- 🔗 Links ativos (routerLinkActive)
- 👤 Informações do usuário
- 🚪 Botão de logout

---

## 📊 Conceitos Avançados Implementados

### 1. **Angular Signals** (Reatividade Granular)

```typescript
// Dashboard Component
readonly loading = signal(false);
readonly metrics = signal<Metric[]>([]);

// Atualização reativa
this.loading.set(true);
this.metrics.set(newMetrics);

// Template se atualiza automaticamente
{{ loading() ? 'Carregando...' : 'Dados carregados' }}
```

**Vantagens:**
- ⚡ Performance superior ao Change Detection padrão
- 🎯 Atualizações granulares apenas onde necessário
- 📝 Sintaxe mais simples que Observables
- 🔄 Interoperabilidade com RxJS via `toSignal()`

### 2. **OnPush Change Detection** + **TrackBy**

```typescript
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CandidatesComponent {
  // TrackBy function para otimizar *ngFor
  trackByCandidate(index: number, candidate: Candidate): number {
    return candidate.id;
  }
}
```

```html
<tr *ngFor="let candidate of candidates; trackBy: trackByCandidate">
  <!-- ... -->
</tr>
```

**Benefícios:**
- 🚀 Até 10x mais rápido que Change Detection padrão
- 💾 Menos re-renderizações desnecessárias
- ♻️ Reuso de elementos DOM com TrackBy

### 3. **State Management com RxJS BehaviorSubject**

```typescript
// candidates.store.ts
export class CandidatesStore {
  private candidatesSubject = new BehaviorSubject<Candidate[]>([]);
  public candidates$ = this.candidatesSubject.asObservable();
  
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();
  
  loadCandidates(): void {
    this.loadingSubject.next(true);
    // Simula uma chamada API
    setTimeout(() => {
      this.candidatesSubject.next(mockCandidates);
      this.loadingSubject.next(false);
    }, 1000);
  }
}
```

### 4. **Standalone Components** (Angular 17+)

Arquitetura moderna sem `NgModule`:

```typescript
@Component({
  selector: 'app-dashboard',
  standalone: true,  // ✅ Standalone
  imports: [CommonModule, ChartComponent, CardStatsComponent],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent { }
```

**Vantagens:**
- 📦 Imports explícitos e localizados
- 🎯 Melhor tree-shaking
- 🔄 Lazy loading simplificado
- 📝 Menos boilerplate

### 5. **Lazy Loading de Rotas**

```typescript
// app.routes.ts
export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard.component')
      .then(m => m.DashboardComponent),
    canActivate: [authGuard]
  }
];
```

**Resultados:**
- 📉 Bundle inicial menor (< 500KB)
- ⚡ Carregamento mais rápido
- 🎯 Componentes carregados sob demanda

### 6. **Functional Guards** (Nova API)

```typescript
// auth.guard.ts
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  if (authService.isAuthenticated()) {
    return true;
  }
  
  return router.parseUrl('/login');
};
```

### 7. **HTTP Interceptor Funcional**

```typescript
// auth.interceptor.ts
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  
  if (token) {
    req = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }
  
  return next(req);
};
```

---

## 🎨 Padrões de Design Utilizados

### 1. **Component Pattern**
- Componentes reutilizáveis e isolados
- Single Responsibility Principle
- Composição sobre herança

### 2. **Service Pattern**
- Lógica de negócio centralizada
- Singleton services (providedIn: 'root')
- Dependency Injection

### 3. **Store Pattern**
- Gerenciamento de estado centralizado
- Single Source of Truth
- Imutabilidade de dados

### 4. **Observer Pattern**
- RxJS Observables para dados assíncronos
- Subject/BehaviorSubject para broadcasting
- Operadores para transformação de dados

---

## 📚 Estrutura de Dados

### Candidate Model

```typescript
export interface Candidate {
  id: number;
  name: string;
  position: string;
  email: string;
  phone: string;
  experience: string;
  status: 'Approved' | 'Pending' | 'Rejected';
  appliedDate: string;
  avatar?: string;
}
```

### Metric Model (Dashboard)

```typescript
interface Metric {
  label: string;
  value: number;
  icon: any;          // Lucide icon
  color: string;
  trend?: number;     // % de mudança
}
```

---

## 🔧 Configuração e Customização

### Cores do Tema

Edite `src/styles.scss` para customizar:

```scss
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --success-color: #10b981;
  --warning-color: #f59e0b;
  --danger-color: #ef4444;
  --info-color: #3b82f6;
}
```

### Configuração de API

Altere o endpoint da API em `src/app/core/services/api.service.ts`:

```typescript
private apiUrl = 'https://sua-api.com/api';
```

---

## 🧪 Testes

### Executar Testes Unitários

```bash
npm test
# ou
ng test
```

### Estrutura de Testes

- `*.spec.ts` - Testes unitários de componentes
- Jasmine + Karma como framework de testes
- Coverage reports gerados automaticamente

---

## 📦 Build de Produção

### Gerar Build Otimizado

```bash
npm run build
# ou
ng build --configuration production
```

**Otimizações aplicadas:**
- ✅ Minificação de código
- ✅ Tree shaking
- ✅ Ahead-of-Time (AOT) compilation
- ✅ Bundle size optimization
- ✅ Source maps (opcional)

### Resultados Esperados

```
Build at: 2026-04-08

Initial Chunk Files        | Size
main.js                    | 245.32 kB
polyfills.js              | 33.08 kB
runtime.js                | 1.02 kB
styles.css                | 89.45 kB
```

---

## 🚀 Deploy

### Opções de Deploy

1. **Netlify** (Recomendado)
```bash
npm run build
# Fazer upload da pasta dist/ para Netlify
```

2. **Vercel**
```bash
vercel --prod
```

3. **Firebase Hosting**
```bash
ng build --configuration production
firebase deploy
```

4. **GitHub Pages**
```bash
ng build --configuration production --base-href "/techjobs/"
npx angular-cli-ghpages --dir=dist/techjobs
```

---

## 🛣️ Roadmap Futuro

### Features Planejadas

- [ ] 🔍 **Busca Avançada**: Filtros múltiplos e salvos
- [ ] 📊 **Charts Interativos**: Integration com Chart.js ou ApexCharts
- [ ] 📱 **PWA Support**: Instalável como app nativo
- [ ] 🌐 **Internacionalização (i18n)**: Suporte multi-idiomas
- [ ] 🔔 **WebSocket Real-time**: Notificações em tempo real
- [ ] 📤 **Exportação de Relatórios**: PDF, Excel, CSV
- [ ] 👥 **Sistema de Permissões**: RBAC (Role-Based Access Control)
- [ ] 💬 **Chat Interno**: Comunicação entre recrutadores
- [ ] 📧 **Email Templates**: Envio automático de emails
- [ ] 🎯 **Testes E2E**: Cypress ou Playwright

### Melhorias Técnicas

- [ ] ✅ Aumentar cobertura de testes (>80%)
- [ ] 🔄 Migration para Signals API completa
- [ ] 📦 Micro-frontends com Module Federation
- [ ] 🎨 Storybook para documentação de componentes
- [ ] 🔐 OAuth 2.0 / SSO integration

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. **Fork o projeto**
2. **Crie uma branch** (`git checkout -b feature/NovaFeature`)
3. **Commit suas mudanças** (`git commit -m 'feat: Adiciona nova feature'`)
4. **Push para a branch** (`git push origin feature/NovaFeature`)
5. **Abra um Pull Request**

### Padrões de Commit

Utilizamos [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: Adiciona nova funcionalidade
fix: Corrige um bug
docs: Mudanças na documentação
style: Formatação de código
refactor: Refatoração de código
test: Adição ou correção de testes
chore: Tarefas de build, configs, etc
```

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👨‍💻 Autor

Desenvolvido com 💜 por **TechJobs Team**

---

## 📞 Suporte

Encontrou um bug? Tem uma sugestão?

- 🐛 [Reporte um Bug](https://github.com/seu-usuario/techjobs/issues)
- 💡 [Solicite uma Feature](https://github.com/seu-usuario/techjobs/issues)
- 📧 Email: contato@techjobs.com

---

## ⭐ Mostre seu apoio

Se este projeto foi útil para você, considere dar uma ⭐️!

---

<div align="center">

**[⬆ Voltar ao topo](#-techjobs---sistema-de-gestão-de-recrutamento)**

Made with ❤️ and Angular 17+

</div>
metrics = signal<DashboardMetric[]>([]);
loading = signal<boolean>(false);
formattedValue = computed(() => this.value().toLocaleString('pt-BR'));
```

### 2. BehaviorSubject Store Pattern
```typescript
private state$ = new BehaviorSubject<CandidatesState>(initialState);
public candidates$ = new Observable<Candidate[]>(...);
```

### 3. OnPush Change Detection + TrackBy
```typescript
changeDetection: ChangeDetectionStrategy.OnPush
trackById(index: number, item: Candidate): number {
  return item.id;
}
```

### 4. Functional Guards e Interceptors
```typescript
export const authGuard = () => { ... }
export const authInterceptor: HttpInterceptorFn = (req, next) => { ... }
```

## 📝 Scripts Disponíveis

- `npm start` - Inicia o servidor de desenvolvimento
- `npm run build` - Build de produção
- `npm test` - Executa testes unitários

## 🎯 Melhorias Futuras

- [ ] Integração com API real
- [ ] Testes unitários completos
- [ ] Formulário de cadastro de candidatos
- [ ] Filtros avançados (por status, cargo, etc.)
- [ ] Export para CSV/PDF
- [ ] Dark mode

## 📄 Licença

Este é um projeto de demonstração para fins educacionais.

---

Desenvolvido com ❤️ usando Angular 17
