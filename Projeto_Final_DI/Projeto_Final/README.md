# Projeto Final — IA's Modernas (Desenvolvimento de Interfaces)

## 1. Visão Geral
Portal web informativo e acessível sobre as principais Inteligências Artificiais generativas de texto (**ChatGPT, Gemini, Grok, Perplexity, Claude e DeepSeek**), desenvolvido com **HTML5, CSS3, JavaScript (ES6+) e Bootstrap 5.3**.

## 2. Estrutura de Pastas
```
Projeto_Final/
├── README.md
└── html/
    ├── index.html          # Página principal (Hero, Carrossel, Abas de IAs, Comparativo, Quiz, WCAG, Contato)
    ├── login.html          # Página de autenticação com validação e acessibilidade
    ├── css/
    │   └── style.css       # Estilos personalizados, variáveis CSS, Modo Escuro e Alto Contraste
    ├── js/
    │   ├── script.js       # Lógica das abas, busca, questionário, persistência de tema/fonte e fallback de imagens
    │   └── login.js        # Validação do formulário de login e alternância de visibilidade de senha
    └── imgs/               # Logotipos vetoriais (SVG) oficiais de cada IA e banners de fallback
```

## 3. Recursos Implementados
- **Acessibilidade (WCAG 2.2 & Lei nº 13.146/2015):** Barra de acessibilidade com aumento/redução/reset de fonte (`A-`, `A`, `A+`), Modo Escuro, Modo Alto Contraste (WCAG AAA), link de pular para o conteúdo principal, foco visível (`:focus-visible`) e navegação por teclado nas abas (`role="tablist"`).
- **Exploração por Abas e Pesquisa:** Alternância dinâmica sem recarregamento de página, exibindo história, pontos positivos, limitações e paleta de cores oficial extraída no Adobe Color.
- **Questionário Interativo:** Recomendação personalizada de IA conforme objetivo, experiência e prioridade do usuário.
