# Guia do Desenvolvedor - FS Academy Landing Page

Este documento fornece uma visão geral completa da arquitetura, estrutura de componentes, fluxo de dados e diretrizes de manutenção para futuros desenvolvedores que venham a modificar ou expandir esta aplicação.

---

## 1. Visão Geral da Arquitetura

A aplicação é uma Single Page Application (SPA) desenvolvida em **React 18** com **TypeScript**, empacotada via **Vite**, estilizada com **Tailwind CSS** e servida por um servidor **Express** (em `server.ts`).

### Tecnologias Principais:
- **Frontend**: React, TypeScript, Tailwind CSS, Lucide React (ícones).
- **Internacionalização**: Contexto customizado (`LanguageContext`) suportando Português (PT) e Inglês (EN).
- **Build & Dev Tooling**: Vite, ESBuild, TypeScript Compiler (`tsc`).

---

## 2. Estrutura de Diretórios (`/src`)

```tree
src/
├── App.tsx                  # Componente raiz que monta todas as seções e modais
├── main.tsx                 # Ponto de entrada ReactDOM
├── index.css                # Configuração do Tailwind (@import "tailwindcss")
├── types.ts                 # Definições de tipos TypeScript (Course, Testimonial, etc.)
├── context/
│   └── LanguageContext.tsx  # Gerenciamento de idioma (PT/EN)
├── components/
│   ├── Navbar.tsx           # Barra de navegação superior
│   ├── MarqueeTicker.tsx    # Ticker de avisos/Black Friday no topo
│   ├── Hero.tsx             # Seção de introdução (Hero)
│   ├── ContextSection.tsx   # Contexto sobre análise comportamental
│   ├── CourseCatalog.tsx    # Seção "Trilha de Desenvolvimento" (Catálogo de cursos)
│   ├── BodyLanguageBanner.tsx# Banner de imagem em destaque ("O Corpo Não Mente")
│   ├── ComboOffer.tsx       # Seção "Oferta Definitiva Black Friday"
│   ├── RankingCalculator.tsx# Simulador de Ranking e Prêmios FS Academy
│   ├── Instructor.tsx       # Seção da instrutora (Francielle Santana)
│   ├── TestimonialsMarquee.tsx# Depoimentos em rolagem infinita
│   ├── FAQ.tsx              # Perguntas frequentes (Accordion)
│   ├── FinalCTA.tsx         # Chamada para ação final
│   ├── Footer.tsx           # Rodapé da página
│   ├── CheckoutModal.tsx    # Modal de checkout / pagamento simulado
│   ├── SyllabusModal.tsx    # Modal com a grade curricular detalhada
│   ├── VideoModal.tsx       # Modal de exibição de vídeo de apresentação
│   └── AuthModal.tsx        # Modal de login/cadastro de aluno
└── data/
    ├── courses.ts           # Dados dos 3 cursos principais (com suporte bilíngue)
    ├── faqs.ts              # Perguntas frequentes
    ├── testimonials.ts      # Depoimentos de alunos
    └── ranking.ts           # Dados para o calculador de ranking
```

---

## 3. Ordem das Seções na Página Principal (`App.tsx`)

As seções aparecem na seguinte ordem estrita no fluxo da página:
1. `Navbar` & `MarqueeTicker` (Cabeçalho fixo com aviso promocional)
2. `Hero` (Apresentação principal e vídeo)
3. `ContextSection` (Fundamentação científica / Comportamental)
4. `CourseCatalog` ("Trilha de Desenvolvimento" - 3 cursos individuais)
5. `BodyLanguageBanner` (Banner visual de impacto com adaptação mobile/desktop)
6. `ComboOffer` ("Oferta Definitiva Black Friday")
7. `RankingCalculator` (Calculadora de pontuação e premiações)
8. `Instructor` (Apresentação da fundadora Francielle Santana)
9. `TestimonialsMarquee` (Prova social / Depoimentos)
10. `FAQ` (Dúvidas frequentes)
11. `FinalCTA` (CTA de fechamento)
12. `Footer` & Modais globais (`Checkout`, `Syllabus`, `Video`, `Auth`)

---

## 4. Diretrizes de Modificação e Manutenção

### A. Adicionando ou Editando Cursos
- Modifique os dados em `src/data/courses.ts`.
- Os preços, descrições e tags suportam tradução através da função `t(ptText, enText)` do `LanguageContext`.

### B. Ajustes de Estilos e Responsividade (`BodyLanguageBanner`, etc.)
- O projeto segue o design system escuro (`bg-black`, tons de `zinc` e destaques em `purple-600`/`purple-500`).
- Para elementos visuais responsivos (como o banner de imagem), utilize regras condicionais de breakpoint do Tailwind (ex: `h-[190px] sm:h-auto object-cover sm:object-contain object-center`).

### C. Sistema de Idiomas
- Qualquer novo texto na interface deve utilizar o hook `useLanguage`:
  ```tsx
  const { t } = useLanguage();
  // Uso:
  {t('Texto em Português', 'English text')}
  ```

### D. Verificação de Código
Antes de finalizar alterações no código, sempre execute a verificação de compilação e tipagem:
```bash
npm run build
```
O projeto utiliza TypeScript estrito (`tsc --noEmit`), garantindo que nenhuma propriedade opcional ou tipo incorreto seja introduzido.
