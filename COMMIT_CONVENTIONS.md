# 📝 Convenções de Commit - TechJobs

Este documento define as convenções de commit utilizadas no projeto TechJobs, baseadas no padrão [Conventional Commits](https://www.conventionalcommits.org/).

---

## 🎯 Objetivo

Manter um histórico de commits limpo, semântico e facilmente navegável, permitindo:

- ✅ Geração automática de CHANGELOGs
- ✅ Versionamento semântico automático (SemVer)
- ✅ Revisão de código mais eficiente
- ✅ Melhor rastreabilidade de mudanças
- ✅ Onboarding facilitado para novos desenvolvedores

---

## 📐 Estrutura do Commit

```
<tipo>[escopo opcional]: <descrição>

[corpo opcional]

[rodapé(s) opcional(is)]
```

### Componentes

1. **Tipo** (obrigatório): Define a natureza da mudança
2. **Escopo** (opcional): Contexto da mudança (componente, módulo, feature)
3. **Descrição** (obrigatório): Resumo conciso da mudança
4. **Corpo** (opcional): Explicação detalhada da mudança
5. **Rodapé** (opcional): Breaking changes, issues relacionadas

---

## 🏷️ Tipos de Commit

### Tipos Principais

| Tipo | Descrição | Versão Semântica |
|------|-----------|------------------|
| `feat` | Nova funcionalidade ou feature | MINOR (0.x.0) |
| `fix` | Correção de bug | PATCH (0.0.x) |
| `docs` | Mudanças apenas em documentação | - |
| `style` | Formatação, ponto-e-vírgula, espaçamento (não afeta código) | - |
| `refactor` | Refatoração sem mudança de comportamento | - |
| `perf` | Melhorias de performance | PATCH |
| `test` | Adição ou correção de testes | - |
| `chore` | Tarefas de build, configs, deps, CI/CD | - |
| `ci` | Mudanças em arquivos de CI/CD | - |
| `build` | Mudanças no sistema de build ou dependências externas | - |
| `revert` | Reverte um commit anterior | - |

### Tipos Especiais

| Tipo | Descrição | Quando Usar |
|------|-----------|-------------|
| `BREAKING CHANGE` | Mudança incompatível com versão anterior | MAJOR (x.0.0) |
| `hotfix` | Correção urgente em produção | PATCH |
| `WIP` | Work in Progress (usar com cautela) | - |

---

## 🎨 Escopos Recomendados

Escopos devem refletir a arquitetura do projeto:

### Componentes

```
feat(dashboard): adiciona gráfico de conversão
fix(candidates): corrige filtro por status
style(header): ajusta espaçamento do logo
```

### Features/Módulos

```
feat(jobs): implementa busca avançada
feat(companies): adiciona modal de edição
fix(interviews): corrige cálculo de data
```

### Serviços/Core

```
refactor(auth): simplifica lógica de refresh token
fix(api): corrige timeout em requisições
perf(candidates-store): otimiza carregamento de dados
```

### Infraestrutura

```
chore(deps): atualiza Angular para 17.3
ci(github-actions): adiciona job de deploy
build(webpack): configura code splitting
```

### Escopos Gerais

```
docs(readme): atualiza instruções de instalação
test(auth-guard): adiciona testes unitários
chore(config): atualiza tsconfig
```

---

## ✍️ Exemplos Práticos

### Feature Simples

```bash
git commit -m "feat(dashboard): adiciona widget de métricas em tempo real"
```

### Fix com Descrição

```bash
git commit -m "fix(candidates): corrige erro ao filtrar por múltiplos status"
```

### Commit com Corpo

```bash
git commit -m "refactor(sidebar): remove funcionalidade de collapse

A funcionalidade de sidebar colapsável estava causando problemas de UX
e foi removida em favor de uma largura fixa de 260px.

Mudanças:
- Remove SidebarService
- Remove event listeners de collapse
- Atualiza estilos para largura fixa
- Remove botão de toggle do AppLayoutComponent"
```

### Breaking Change

```bash
git commit -m "feat(auth)!: migra autenticação para OAuth 2.0

BREAKING CHANGE: A autenticação básica foi removida.
Todos os usuários devem migrar para OAuth 2.0.

Antes:
const token = await authService.login(email, password);

Depois:
const token = await authService.loginWithOAuth(provider);

Referências: #123, #124"
```

### Multiple Fixes

```bash
git commit -m "fix(forms): corrige validações em múltiplos formulários

- Adiciona validação de email em LoginComponent
- Corrige validação de telefone em CandidatesComponent
- Melhora mensagens de erro em SettingsComponent

Closes #45, #67, #89"
```

### Performance Optimization

```bash
git commit -m "perf(candidates): implementa virtualização de tabela

Reduz tempo de renderização de 2.5s para 150ms em listas com 1000+ itens.

- Adiciona CDK Virtual Scroll
- Implementa TrackBy functions
- Otimiza OnPush change detection"
```

### Hotfix

```bash
git commit -m "hotfix(api): corrige vazamento de memória em requisições

Aplicado diretamente em produção devido à criticidade.

Closes #234"
```

---

## 🚫 O Que Evitar

### ❌ Mensagens Vagas

```bash
# EVITAR
git commit -m "fix bug"
git commit -m "update code"
git commit -m "changes"
git commit -m "wip"
```

### ✅ Mensagens Descritivas

```bash
# PREFERIR
git commit -m "fix(auth): corrige timeout em refresh token"
git commit -m "refactor(dashboard): extrai lógica de métricas para service"
git commit -m "docs(api): adiciona exemplos de uso do ApiService"
```

### ❌ Commits Muito Grandes

```bash
# EVITAR (múltiplas mudanças não relacionadas)
git commit -m "feat: adiciona jobs, companies, interviews, reports, settings"
```

### ✅ Commits Atômicos

```bash
# PREFERIR (um commit por feature)
git commit -m "feat(jobs): adiciona componente de listagem de vagas"
git commit -m "feat(companies): adiciona componente de empresas parceiras"
git commit -m "feat(interviews): adiciona componente de agendamento"
```

---

## 📏 Regras de Formatação

### Descrição (Subject Line)

- ✅ Usar modo imperativo ("adiciona" não "adicionado" ou "adicionando")
- ✅ Não capitalizar a primeira letra (exceto nomes próprios)
- ✅ Sem ponto final
- ✅ Máximo de 72 caracteres
- ✅ Em português (padrão do projeto)

```bash
# ✅ CORRETO
git commit -m "feat(auth): adiciona autenticação via Google"

# ❌ INCORRETO
git commit -m "Feat(Auth): Adicionado autenticação via Google."
```

### Corpo (Body)

- ✅ Separar do subject com uma linha em branco
- ✅ Descrever **o quê** e **por quê**, não **como**
- ✅ Quebrar linhas em 72 caracteres
- ✅ Usar bullet points quando apropriado

### Rodapé (Footer)

- ✅ `BREAKING CHANGE:` para mudanças incompatíveis
- ✅ `Closes #123` ou `Fixes #456` para referenciar issues
- ✅ `Refs #789` para commits relacionados

---

## 🔄 Workflow Recomendado

### 1. Commits Locais Frequentes

Durante o desenvolvimento, faça commits pequenos e frequentes:

```bash
git commit -m "wip(jobs): implementa estrutura básica"
git commit -m "wip(jobs): adiciona tabela de vagas"
git commit -m "wip(jobs): implementa filtros"
```

### 2. Rebase Interativo Antes do Push

Consolide commits WIP em commits semânticos:

```bash
git rebase -i HEAD~3
# Squash commits WIP em um único commit feat
```

Resultado final:

```bash
git commit -m "feat(jobs): implementa listagem de vagas com filtros

- Adiciona componente JobsComponent
- Implementa tabela responsiva com skeleton loading
- Adiciona filtros por status, localização e salário
- Integra com JobsService para busca de dados"
```

### 3. Push para Branch Remoto

```bash
git push origin feature/jobs-listing
```

---

## 🤖 Automação

### Commitlint (Recomendado)

Instale para validar mensagens automaticamente:

```bash
npm install --save-dev @commitlint/cli @commitlint/config-conventional
```

**commitlint.config.js:**

```javascript
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [2, 'always', [
      'feat', 'fix', 'docs', 'style', 'refactor',
      'perf', 'test', 'chore', 'ci', 'build', 'revert'
    ]],
    'subject-case': [2, 'never', ['upper-case', 'pascal-case']],
    'subject-max-length': [2, 'always', 72]
  }
};
```

### Husky + Commitlint

Valide commits no pre-commit hook:

```bash
npm install --save-dev husky
npx husky init
echo "npx --no -- commitlint --edit \$1" > .husky/commit-msg
```

### Commitizen (Interface Interativa)

```bash
npm install --save-dev commitizen cz-conventional-changelog

# Usar
npx cz
```

---

## 📊 Geração de Changelog

Com commits convencionais, gere changelogs automaticamente:

```bash
npm install --save-dev standard-version

# Gerar changelog e nova versão
npm run release
```

**package.json:**

```json
{
  "scripts": {
    "release": "standard-version",
    "release:minor": "standard-version --release-as minor",
    "release:major": "standard-version --release-as major"
  }
}
```

---

## 🎓 Cheat Sheet

```bash
# Features
feat(escopo): adiciona nova funcionalidade

# Bugs
fix(escopo): corrige bug específico

# Documentação
docs(readme): atualiza instruções

# Estilos/Formatação
style(componente): ajusta indentação

# Refatoração
refactor(service): simplifica lógica

# Performance
perf(lista): otimiza renderização

# Testes
test(auth): adiciona testes unitários

# Build/CI/CD
chore(deps): atualiza dependências
ci(github): configura workflow
build(webpack): ajusta configuração

# Breaking Changes
feat(api)!: remove endpoint v1
BREAKING CHANGE: API v1 foi removida
```

---

## 📚 Referências

- [Conventional Commits Specification](https://www.conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)
- [Angular Commit Guidelines](https://github.com/angular/angular/blob/main/CONTRIBUTING.md#commit)
- [Commitlint](https://commitlint.js.org/)
- [Standard Version](https://github.com/conventional-changelog/standard-version)

---

## 💡 Dicas Finais

1. **Seja Consistente**: Siga sempre o mesmo padrão
2. **Seja Claro**: Um commit bom é autoexplicativo
3. **Seja Atômico**: Um commit = uma mudança lógica
4. **Revise Antes**: Use `git log` para verificar histórico
5. **Documente**: Use o corpo do commit para contexto adicional

---

<div align="center">

**Commits bem escritos = Histórico limpo = Projeto profissional** ✨

[↩️ Voltar ao README](README.md)

</div>
