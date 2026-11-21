# 🌟 Gêniozinho em Ação - Portal VIP de Materiais Educativos (Clone)

Este projeto é um clone completo, fiel e funcional da plataforma [Gêniozinho em Ação](https://membrosgeniozinhoemacao.netlify.app/).

---

## 🚀 Como Executar Imediatamente

Você tem **duas formas** de usar e visualizar este projeto:

### Opção 1: Visualização Imediata (Sem Instalar Nada)
Abra diretamente o arquivo [`standalone.html`](./standalone.html) com dois cliques em qualquer navegador (Chrome, Edge, Firefox, etc.). Ele já vem com todos os estilos, ícones Lucide, as 59 atividades com links do Google Drive, as atividades extras com checkout, os grupos de WhatsApp e a Central de Ajuda.

### Opção 2: Projeto Completo em React + Vite + TypeScript + Tailwind CSS
Para desenvolvedores que queiram expandir, customizar componentes ou publicar sua própria versão:

1. Abra o terminal na pasta do projeto:
   ```bash
   cd C:\Users\teste\.gemini\antigravity\scratch\membrosgeniozinhoemacao
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor local:
   ```bash
   npm run dev
   ```
4. Para gerar a versão de produção:
   ```bash
   npm run build
   ```

---

## 📁 Estrutura do Projeto

```text
membrosgeniozinhoemacao/
├── public/                     # Imagens estáticas e banners
│   ├── comunidade-desktop.png  # Banner para desktop da comunidade VIP
│   ├── comunidade-mobile.jpg   # Banner para mobile da comunidade VIP
│   └── favicon.ico             # Favicon oficial
├── src/
│   ├── components/             # Componentes React modulares
│   │   ├── Header.tsx          # Cabeçalho com logo e badge Membro VIP
│   │   ├── Hero.tsx            # Seção de boas-vindas
│   │   ├── CommunitySection.tsx# Card dos grupos de WhatsApp VIP
│   │   ├── ActivityCard.tsx    # Card de cada atividade com imagem, botões e badges
│   │   ├── ActivityModal.tsx   # Modal de pré-visualização detalhada
│   │   ├── ExtraActivitiesSection.tsx # Seção de materiais extras e coleções especiais
│   │   ├── ExtraActivityCard.tsx # Card dos produtos extras com desconto
│   │   ├── FaqSection.tsx      # Sanfona interativa de Perguntas Frequentes e suporte
│   │   └── Footer.tsx          # Rodapé com selos de segurança e direitos autorais
│   ├── data/
│   │   ├── materials.ts        # Base de dados completa com as 59 atividades
│   │   ├── extras.ts           # Base de dados dos 6 materiais extras
│   │   ├── faqs.ts             # Base de dados das 5 perguntas frequentes
│   │   └── categories.ts       # Categorias e mapeamento de ícones
│   ├── types/
│   │   └── index.ts            # Interfaces TypeScript
│   ├── App.tsx                 # Aplicação principal com busca e filtros reativos
│   ├── main.tsx                # Entrada do React 19
│   └── index.css               # Configuração do Tailwind CSS e variáveis de cor
├── standalone.html             # Versão pronta para abrir no navegador sem build
├── package.json                # Dependências e scripts do projeto
├── tailwind.config.js          # Configuração de temas e cores
├── vite.config.ts              # Configuração do Vite
└── tsconfig.json               # Configuração do TypeScript
```

---

## ✨ Recursos Implementados

1. **Catálogo Completo com 59 Materiais Educativos**:
   - Alfabetização, Números, Atividades Sensoriais, Ensino Completo, Jogos Educativos e Novidades.
   - Cada card possui botão para **Visualizar** em modal e botão para **Abrir Drive** diretamente na pasta correspondente.
2. **Busca e Filtro em Tempo Real**:
   - Filtro instantâneo por nome e categoria com contadores de itens em cada aba.
3. **Modal de Detalhes da Atividade**:
   - Exibe pré-visualização ampliada, especificações (300 DPI, folha A4) e link direto para o Google Drive.
4. **Comunidade VIP no WhatsApp**:
   - Banners responsivos para desktop e mobile.
   - Links diretos para os 3 grupos VIP no WhatsApp.
5. **Materiais Extras & Coleções Especiais**:
   - 6 atividades extras com botões de compra direta com desconto de membro.
6. **Central de Ajuda & FAQ**:
   - Accordion interativo com as dúvidas mais comuns sobre impressão e download.
   - Botão para atendimento direto no WhatsApp de suporte.
7. **Design 100% Responsivo**:
   - Totalmente adaptado para computadores, tablets e smartphones.

---

## 🚢 Como Publicar (Deploy)

### Na Netlify
1. Conecte o repositório ou arraste a pasta `dist` gerada por `npm run build` na aba **Deploys** da Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`

### Na Vercel
1. Importe o repositório na Vercel com as configurações padrão do Vite.
