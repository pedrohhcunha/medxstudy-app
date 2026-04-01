# Dashboard Administrativo - MedXStudy

Dashboard administrativo completo e funcional seguindo o padrão visual do dashboard do aluno.

## 📊 Módulos Implementados

### 1. **Visão Geral de Usuários** (UserOverviewCards)

- Total de usuários cadastrados
- Usuários ativos (diários/semanais/mensais)
- Taxa de novos cadastros com crescimento percentual
- Cards com ícones e gradientes visuais

### 2. **Engajamento por Módulo** (ModuleEngagementChart)

- Gráfico de barras mostrando usuários por módulo
- Percentual de utilização de cada módulo:
  - Notes (Notas)
  - Chat IA (NeuroX)
  - Agenda
- Frequência média de uso semanal
- Cards detalhados com métricas individuais

### 3. **Retenção de Usuários** (RetentionMetrics)

- Taxa de retenção semanal
- Taxa de retenção mensal
- Churn rate geral
- Churn semanal e mensal detalhados
- Barras de progresso visuais

### 4. **Interações com IA - NeuroX** (AIInteractionsChart)

- Volume total de interações
- Distribuição por modo:
  - SIM (Simulados)
  - TEST (Provas)
  - THINK (Pensamento)
- Gráfico de pizza com legenda
- Taxa de crescimento destacada
- Cards detalhados por modo

### 5. **Progressão de Assinaturas** (SubscriptionProgressionChart)

- Resumo geral:
  - Assinaturas ativas
  - Novas assinaturas
  - Renovações
  - Cancelamentos
- Detalhamento por tipo de plano
- Métricas individuais por plano

## 🎨 Design e UX

### Padrão Visual

- Seguindo o design system do dashboard do aluno
- Cards com bordas arredondadas e efeitos de blur
- Gradientes sutis para destacar áreas
- Ícones coloridos do Hugeicons React
- Cores semânticas (verde = positivo, vermelho = negativo, azul = informação)
- Modo escuro totalmente suportado

### Responsividade

- Grid adaptativo para diferentes tamanhos de tela
- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Layout flexível que se ajusta automaticamente

### Estados de Loading

- Skeleton loaders para todos os componentes
- Feedback visual durante carregamento
- Estados de erro amigáveis

## 🔧 Estrutura de Arquivos

```
src/features/dashboard/
├── api/
│   └── get-dashboard-stats.ts       # API para buscar dados do dashboard
├── components/
│   ├── user-overview-cards.tsx      # Cards de visão geral
│   ├── module-engagement-chart.tsx  # Gráfico de engajamento
│   ├── retention-metrics.tsx        # Métricas de retenção
│   ├── ai-interactions-chart.tsx    # Gráfico de interações IA
│   └── subscription-progression-chart.tsx  # Progressão de assinaturas
└── index.ts                         # Exportações centralizadas
```

## 📡 API Endpoints

### GET /admin/dashboard/stats

Retorna todos os dados necessários para o dashboard:

```typescript
{
  userOverview: {
    totalUsers: number;
    activeUsersDaily: number;
    activeUsersWeekly: number;
    activeUsersMonthly: number;
    newSignupsRate: number;
    newSignupsThisMonth: number;
  },
  moduleEngagement: {
    notes: { usersCount, percentage, averageFrequency },
    chat: { usersCount, percentage, averageFrequency },
    agenda: { usersCount, percentage, averageFrequency }
  },
  userRetention: {
    weeklyRetention: number;
    monthlyRetention: number;
    churnRate: number;
    weeklyChurn: number;
    monthlyChurn: number;
  },
  subscriptionProgression: {
    activeSubscriptions: number;
    newSubscriptions: number;
    renewals: number;
    cancellations: number;
    byPlan: Array<{
      planType: string;
      active: number;
      new: number;
      renewals: number;
      cancellations: number;
    }>
  },
  aiInteractions: {
    totalInteractions: number;
    byMode: {
      SIM: number;
      TEST: number;
      THINK: number;
    },
    growthRate: number;
  }
}
```

## 🚀 Uso

O dashboard é carregado automaticamente na rota `/app/dashboard` com prefetch de dados via React Router loader.

### Loader Configuration

```typescript
export const clientLoader = (queryClient: QueryClient) => async () => {
  const query = getDashboardStatsQueryOptions();
  return (
    queryClient.getQueryData(query.queryKey) ??
    (await queryClient.fetchQuery(query))
  );
};
```

### React Query Integration

- Cache automático de dados
- Refetch em background
- Estados de loading/error gerenciados
- Invalidação inteligente de cache

## 🎯 Funcionalidades Principais

1. **Visualização em Tempo Real**: Dados atualizados automaticamente
2. **Métricas Acionáveis**: KPIs claros e objetivos para tomada de decisão
3. **Comparativos**: Taxas de crescimento e mudanças percentuais
4. **Drill-down**: Detalhamento por categorias e períodos
5. **Exportação**: Dados podem ser exportados (futuro)

## 📈 Métricas Rastreadas

### Usuários

- Total de cadastros
- Atividade por período (dia/semana/mês)
- Taxa de crescimento
- Novos cadastros

### Engajamento

- Uso por funcionalidade
- Frequência de acesso
- Usuários ativos por módulo
- Percentual de adoção

### Retenção

- Retorno de usuários (semanal/mensal)
- Taxa de abandono (churn)
- Comparativo temporal

### Assinaturas

- Status de assinaturas
- Movimentação (novas/renovações/cancelamentos)
- Performance por tipo de plano

### IA (NeuroX)

- Volume total de interações
- Distribuição por modo de uso
- Taxa de crescimento

## 🔒 Permissões

Acesso restrito a usuários com role de **Admin** apenas.

## 🎨 Customização

Os componentes são modulares e podem ser facilmente customizados:

- Cores via Tailwind CSS variables
- Ícones via Hugeicons React
- Gráficos via Recharts
- Layout via CSS Grid

## 📱 Mobile Support

Totalmente responsivo com:

- Grid adaptativo
- Fontes escaláveis
- Touch-friendly
- Performance otimizada
