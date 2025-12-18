# ⏱️ Cronômetro CodeCon

Cronômetro profissional desenvolvido com Next.js 16, React e TypeScript para eventos e apresentações.

## 🚀 Tecnologias

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Radix UI** (componentes acessíveis)
- **Lucide React** (ícones)
- **next-themes** (suporte a temas)

## 📁 Estrutura do Projeto

```
cronometro-codecon/
├── app/                    # App Router do Next.js
│   ├── globals.css        # Estilos globais e tokens de design
│   ├── layout.tsx         # Layout raiz com providers
│   └── page.tsx           # Página principal do cronômetro
├── components/
│   ├── timer/             # Componentes do cronômetro
│   │   ├── timer-controls.tsx  # Botões de controle
│   │   ├── timer-display.tsx   # Exibição do tempo
│   │   └── timer-edit.tsx      # Modo de edição
│   ├── theme-provider.tsx      # Provider de temas
│   └── ui/                     # Componentes UI base (shadcn/ui)
├── hooks/
│   └── use-timer.ts       # Hook customizado para lógica do timer
├── lib/
│   ├── constants.ts       # Constantes da aplicação
│   └── utils.ts           # Funções utilitárias
└── public/                # Arquivos estáticos

```

## 🏗️ Arquitetura e Boas Práticas

### Princípios Aplicados

1. **Separation of Concerns**
   - Lógica de negócio separada em hooks customizados
   - Componentes UI isolados e reutilizáveis
   - Constantes centralizadas

2. **Component Composition**
   - Componentes pequenos e focados
   - Props bem definidas com TypeScript
   - Reutilização através de composição

3. **Type Safety**
   - TypeScript strict mode habilitado
   - Interfaces bem definidas
   - Sem `any` types

4. **Design System**
   - Uso de design tokens (CSS variables)
   - Cores padronizadas no tema
   - Componentes acessíveis (Radix UI)

5. **Performance**
   - Server Components por padrão
   - Client Components apenas quando necessário
   - Otimização de re-renders

## 🎨 Sistema de Design

O projeto usa um sistema de design tokens baseado em CSS variables:

- `--primary`: Cor primária (cyan #00ffcc)
- `--background`: Cor de fundo
- `--foreground`: Cor de texto
- `--destructive`: Cor de ações destrutivas
- E mais...

Suporte completo a tema claro e escuro via `next-themes`.

## 🛠️ Scripts Disponíveis

```bash
# Desenvolvimento
pnpm dev

# Build para produção
pnpm build

# Iniciar servidor de produção
pnpm start

# Lint
pnpm lint
```

## 📝 Componentes Principais

### `useTimer` Hook
Hook customizado que encapsula toda a lógica do cronômetro:
- Controle de tempo
- Play/Pause
- Reset
- Conversão de valores

### `TimerDisplay`
Exibição do cronômetro com formatação adequada.

### `TimerEdit`
Modo de edição com inputs para horas, minutos e segundos.

### `TimerControls`
Botões de controle (fullscreen, editar, resetar, play/pause).

## 🔧 Melhorias Implementadas

- ✅ Removido `ignoreBuildErrors` para garantir type safety
- ✅ Adicionado ThemeProvider para suporte a temas
- ✅ Fontes Google aplicadas corretamente
- ✅ Componentes refatorados seguindo SRP
- ✅ Hook customizado para lógica do timer
- ✅ Uso de design tokens ao invés de cores hardcoded
- ✅ Acessibilidade melhorada com aria-labels
- ✅ Metadata atualizada
- ✅ Idioma definido como pt-BR

## 📄 Licença

MIT