/* =========================================================
   PROJETO IA'S MODERNAS — SCRIPT PRINCIPAL
   ========================================================= */

const intelligenceData = {
    chatgpt: {
        name: "ChatGPT",
        category: "ASSISTENTE DE INTELIGÊNCIA ARTIFICIAL",
        meta: "Criador: OpenAI • Lançamento: Novembro de 2022 • Melhor para: Versatilidade, escrita e programação",
        image: "imgs/chatgpt.svg",
        description: "Desenvolvido pela OpenAI, o ChatGPT é uma ferramenta de inteligência artificial voltada à conversação, produção de textos, explicações didáticas e auxílio em programação e resolução de problemas.",
        history: "Lançado publicamente em novembro de 2022 com base na arquitetura GPT, o ChatGPT popularizou o uso de modelos de linguagem generativos. Desde então, evoluiu com capacidades multimodais (voz, visão e análise de arquivos) e raciocínio avançado.",
        pros: [
            "Excelente versatilidade para redação, resumos e brainstorming.",
            "Explicação clara e passo a passo de conceitos complexos.",
            "Forte suporte à programação e depuração de código."
        ],
        cons: [
            "Pode gerar informações incorretas (alucinações).",
            "Exige conferência humana das respostas técnicas.",
            "Recursos avançados e limites variam conforme o plano."
        ],
        colors: ["#010440", "#3876F2", "#3462BF", "#E6E6E9", "#0D0D0D"]
    },

    gemini: {
        name: "Gemini",
        category: "INTELIGÊNCIA ARTIFICIAL DO GOOGLE",
        meta: "Criador: Google DeepMind • Lançamento: Dezembro de 2023 • Melhor para: Multimodalidade e produtividade Google",
        image: "imgs/gemini.svg",
        description: "O Gemini é a família de modelos multimodais de inteligência artificial desenvolvida pelo Google, projetada para compreender e integrar texto, imagens, áudio, vídeo e código de forma nativa.",
        history: "Apresentado pelo Google em dezembro de 2023 em substituição ao Bard, o Gemini consolidou pesquisas do Google Brain e DeepMind, integrando-se diretamente ao Google Workspace, Android e Busca.",
        pros: [
            "Integração nativa com Google Docs, Drive, Gmail e Pesquisa.",
            "Capacidade multimodal nativa e ampla janela de contexto.",
            "Agilidade em tarefas de produtividade e síntese."
        ],
        cons: [
            "Disponibilidade de recursos pode variar por região ou conta.",
            "Respostas factuais devem ser sempre verificadas.",
            "Funcionalidades avançadas dependem de assinatura."
        ],
        colors: ["#F25764", "#3084F2", "#389BF2", "#F2BD1D", "#F2F2F2"]
    },

    grok: {
        name: "Grok",
        category: "INTELIGÊNCIA ARTIFICIAL DA XAI",
        meta: "Criador: xAI (Elon Musk) • Lançamento: Novembro de 2023 • Melhor para: Assuntos em tempo real e conversação",
        image: "imgs/grok.svg",
        description: "O Grok é um assistente de inteligência artificial desenvolvido pela xAI, focado em conversação dinâmica, geração de conteúdo e acompanhamento de informações atualizadas.",
        history: "Anunciado pela xAI em novembro de 2023, o Grok foi projetado para oferecer respostas diretas e acesso rápido a discussões públicas e tendências em tempo real.",
        pros: [
            "Acesso rápido a assuntos atuais e tendências.",
            "Integração direta com o ecossistema da plataforma X.",
            "Estilo de resposta direto e adaptável."
        ],
        cons: [
            "Informações baseadas em redes sociais exigem verificação rigorosa.",
            "Disponibilidade vinculada aos planos da plataforma.",
            "Menor foco em fluxos corporativos tradicionais."
        ],
        colors: ["#A6A5A4", "#D9D9D9", "#737272", "#262525", "#0D0D0D"]
    },

    perplexity: {
        name: "Perplexity",
        category: "MOTOR DE RESPOSTAS E PESQUISA",
        meta: "Criador: Perplexity AI • Lançamento: Agosto de 2022 • Melhor para: Pesquisa com fontes e citações",
        image: "imgs/perplexity.svg",
        description: "O Perplexity é um motor de respostas conversacional baseado em inteligência artificial que combina busca na web em tempo real com modelos de linguagem, exibindo citações numeradas para cada afirmação.",
        history: "Fundada em agosto de 2022 por ex-pesquisadores de IA, a Perplexity AI destacou-se por priorizar transparência, rastreabilidade de fontes e pesquisa acadêmica ou jornalística.",
        pros: [
            "Apresenta referências e links clicáveis em todas as respostas.",
            "Ideal para pesquisas acadêmicas e verificação de fatos.",
            "Organização clara e objetiva dos resultados."
        ],
        cons: [
            "As fontes citadas ainda precisam ser conferidas pelo usuário.",
            "Menos voltado para escrita criativa longa.",
            "Limite diário de buscas aprofundadas na versão gratuita."
        ],
        colors: ["#0A0B0D", "#1E2126", "#545659", "#D2D5D9"]
    },

    claude: {
        name: "Claude",
        category: "ASSISTENTE DE INTELIGÊNCIA ARTIFICIAL",
        meta: "Criador: Anthropic • Lançamento: Março de 2023 • Melhor para: Análise de documentos e escrita natural",
        image: "imgs/claude.svg",
        description: "Claude é uma família de modelos de inteligência artificial criada pela Anthropic com foco em segurança (Constitutional AI), escrita fluida, programação e análise detalhada de documentos extensos.",
        history: "A Anthropic foi fundada em 2021 e lançou a primeira versão do Claude em março de 2023. Suas gerações seguintes tornaram-se referência em engenharia de software e leitura de arquivos longos.",
        pros: [
            "Excelente compreensão e síntese de PDFs e textos extensos.",
            "Escrita natural, bem estruturada e menos robótica.",
            "Alta precisão em tarefas de programação e revisão."
        ],
        cons: [
            "Limites de mensagens podem ser atingidos rapidamente no plano gratuito.",
            "Não possui geração nativa de imagens.",
            "Requer revisão em dados altamente específicos."
        ],
        colors: ["#020426", "#F2EBDF", "#D97059", "#D99282", "#0D0D0D"]
    },

    deepseek: {
        name: "DeepSeek",
        category: "MODELOS DE RACIOCÍNIO E CÓDIGO",
        meta: "Criador: DeepSeek • Lançamento: 2023 / 2025 (R1) • Melhor para: Raciocínio lógico, matemática e código",
        image: "imgs/deepseek.svg",
        description: "DeepSeek é uma empresa de pesquisa em inteligência artificial reconhecida pelo desenvolvimento de modelos de linguagem de alto desempenho voltados ao raciocínio lógico, matemática e programação.",
        history: "Fundada em 2023, a DeepSeek ganhou destaque global ao publicar modelos eficientes e de pesos abertos (como DeepSeek-V3 e DeepSeek-R1), democratizando o acesso a modelos avançados de raciocínio.",
        pros: [
            "Forte desempenho em lógica, matemática e programação.",
            "Disponibilização de modelos com pesos abertos para a comunidade.",
            "Exibição transparente da cadeia de raciocínio."
        ],
        cons: [
            "Respostas precisam ser validadas em contextos críticos.",
            "Importante avaliar políticas de privacidade e tratamento de dados.",
            "Instabilidade ocasional nos servidores web em horários de pico."
        ],
        colors: ["#4174D9", "#6393F2", "#88ABF2", "#D0DFF2", "#E9EEF2"]
    }
};

/* =========================================================
   TROCA DE ABAS E NAVEGAÇÃO POR TECLADO (ARIA TABLIST)
   ========================================================= */

const tabs = document.querySelectorAll(".ia-tab");
const tabKeys = Array.from(tabs).map(t => t.dataset.ia);

function showIA(key) {
    const ia = intelligenceData[key];
    if (!ia) return;

    document.getElementById("iaName").textContent = ia.name;
    document.getElementById("iaCategory").textContent = ia.category;
    document.getElementById("iaMeta").textContent = ia.meta;
    document.getElementById("iaDescription").textContent = ia.description;
    document.getElementById("iaHistory").textContent = ia.history;

    const image = document.getElementById("iaImage");
    image.src = ia.image;
    image.alt = "Identidade visual e logotipo da ferramenta " + ia.name;

    const pros = document.getElementById("iaPros");
    const cons = document.getElementById("iaCons");
    pros.innerHTML = "";
    cons.innerHTML = "";

    ia.pros.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        pros.appendChild(li);
    });

    ia.cons.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        cons.appendChild(li);
    });

    const palette = document.getElementById("iaPalette");
    palette.innerHTML = "";

    ia.colors.forEach(color => {
        const wrapper = document.createElement("div");
        wrapper.className = "color-swatch-item";

        const swatch = document.createElement("div");
        swatch.className = "color-swatch";
        swatch.style.backgroundColor = color;
        swatch.title = "Cor " + color;
        swatch.setAttribute("role", "img");
        swatch.setAttribute("aria-label", "Amostra de cor hexadecimal " + color);

        const label = document.createElement("span");
        label.className = "color-hex";
        label.textContent = color;

        wrapper.appendChild(swatch);
        wrapper.appendChild(label);
        palette.appendChild(wrapper);
    });

    const panel = document.getElementById("iaContent");
    panel.setAttribute("aria-labelledby", "tab-" + key);

    tabs.forEach(tab => {
        const active = tab.dataset.ia === key;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", String(active));
        tab.setAttribute("tabindex", active ? "0" : "-1");
    });
}

tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
        showIA(tab.dataset.ia);
    });

    // Suporte a setas esquerda/direita no padrão WAI-ARIA Tabs
    tab.addEventListener("keydown", (e) => {
        let nextIndex = null;
        if (e.key === "ArrowRight") {
            nextIndex = (index + 1) % tabs.length;
        } else if (e.key === "ArrowLeft") {
            nextIndex = (index - 1 + tabs.length) % tabs.length;
        }
        if (nextIndex !== null) {
            e.preventDefault();
            tabs[nextIndex].focus();
            showIA(tabKeys[nextIndex]);
        }
    });
});

/* =========================================================
   PESQUISA INTELIGENTE DE IAs
   ========================================================= */

const searchIA = document.getElementById("searchIA");

if (searchIA) {
    searchIA.addEventListener("input", function () {
        const search = this.value.toLowerCase().trim();
        const message = document.getElementById("searchMessage");

        if (!search) {
            message.textContent = "";
            return;
        }

        const found = Object.entries(intelligenceData).find(([key, ia]) =>
            ia.name.toLowerCase().includes(search) ||
            ia.description.toLowerCase().includes(search) ||
            ia.meta.toLowerCase().includes(search)
        );

        if (found) {
            showIA(found[0]);
            message.textContent = "Ferramenta selecionada: " + found[1].name + ".";
        } else {
            message.textContent = "Nenhuma ferramenta encontrada para '" + this.value + "'. Tente ChatGPT, Gemini, Grok, Perplexity, Claude ou DeepSeek.";
        }
    });
}

/* =========================================================
   QUESTIONÁRIO DE RECOMENDAÇÃO
   ========================================================= */

const quizForm = document.getElementById("quizForm");

if (quizForm) {
    quizForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const objective = document.getElementById("objective").value;
        const experience = document.getElementById("experience").value;
        const priority = document.getElementById("priority").value;

        if (!objective || !experience || !priority) return;

        let recommendation = "ChatGPT";
        let targetKey = "chatgpt";
        let explanation = "";

        if (objective === "research" || priority === "sources") {
            recommendation = "Perplexity";
            targetKey = "perplexity";
            explanation = "É a melhor escolha para pesquisas factuais e acadêmicas, pois exibe referências e links verificáveis junto às respostas.";
        } else if (objective === "code") {
            recommendation = "DeepSeek ou ChatGPT";
            targetKey = "deepseek";
            explanation = "Ambas oferecem excelente desempenho em lógica, algoritmos e depuração de código.";
        } else if (objective === "analysis") {
            recommendation = "Claude";
            targetKey = "claude";
            explanation = "Destaca-se na leitura de documentos longos, síntese crítica e redação natural.";
        } else if (objective === "current") {
            recommendation = "Grok ou Perplexity";
            targetKey = "grok";
            explanation = "São indicados para acompanhar tópicos recentes e discussões em tempo real.";
        } else {
            recommendation = "Gemini ou ChatGPT";
            targetKey = "gemini";
            explanation = "São assistentes versáteis para escrita, estudos e produtividade integrada no dia a dia.";
        }

        if (experience === "beginner" && priority === "simplicity") {
            explanation += " Como você está começando, aproveite comandos claros e objetivos para testar aos poucos.";
        }

        const result = document.getElementById("quizResult");
        result.innerHTML = `
            <h4><i class="fa-solid fa-star" aria-hidden="true"></i> Recomendação: ${recommendation}</h4>
            <p class="mb-2">${explanation}</p>
            <button type="button" class="btn btn-sm btn-primary-custom mt-1" onclick="selectFromQuiz('${targetKey}')">
                Ver ficha completa da ferramenta
            </button>
        `;
        result.classList.add("visible");
    });
}

function selectFromQuiz(key) {
    showIA(key);
    document.getElementById("inteligencias").scrollIntoView({ behavior: "smooth" });
}

/* =========================================================
   CONTROLES DE ACESSIBILIDADE (COM PERSISTÊNCIA LOCAL)
   ========================================================= */

const themeButton = document.getElementById("themeButton");
const themeButtonText = document.getElementById("themeButtonText");
const contrastButton = document.getElementById("contrastButton");

function applyDarkTheme(isDark) {
    document.body.classList.toggle("dark-theme", isDark);
    if (themeButton) {
        themeButton.setAttribute("aria-pressed", String(isDark));
        const icon = themeButton.querySelector("i");
        if (icon) {
            icon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
        }
        if (themeButtonText) {
            themeButtonText.textContent = isDark ? "Modo Claro" : "Modo Escuro";
        }
    }
    localStorage.setItem("ias_dark_theme", isDark ? "1" : "0");
}

function applyHighContrast(isContrast) {
    document.body.classList.toggle("high-contrast", isContrast);
    if (contrastButton) {
        contrastButton.setAttribute("aria-pressed", String(isContrast));
    }
    localStorage.setItem("ias_high_contrast", isContrast ? "1" : "0");
}

if (themeButton) {
    themeButton.addEventListener("click", () => {
        applyDarkTheme(!document.body.classList.contains("dark-theme"));
    });
}

if (contrastButton) {
    contrastButton.addEventListener("click", () => {
        applyHighContrast(!document.body.classList.contains("high-contrast"));
    });
}

let fontSize = parseInt(localStorage.getItem("ias_font_size"), 10) || 16;

function updateFontSize(newSize) {
    fontSize = Math.min(Math.max(newSize, 12), 24);
    document.documentElement.style.fontSize = fontSize + "px";
    localStorage.setItem("ias_font_size", String(fontSize));
}

document.getElementById("increaseFont")?.addEventListener("click", () => updateFontSize(fontSize + 2));
document.getElementById("decreaseFont")?.addEventListener("click", () => updateFontSize(fontSize - 2));
document.getElementById("resetFont")?.addEventListener("click", () => updateFontSize(16));

/* =========================================================
   FORMULÁRIO DE CONTATO
   ========================================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();
        const feedback = document.getElementById("contactFeedback");

        if (!name || !email || !subject || !message) {
            feedback.textContent = "Por favor, preencha todos os campos obrigatórios.";
            return;
        }

        feedback.textContent = `Obrigado, ${name}! Sua mensagem sobre "${subject}" foi validada com sucesso.`;
        this.reset();
    });
}

/* =========================================================
   FALLBACK DE IMAGENS DO CARROSSEL (GARANTE FUNCIONAMENTO OFFLINE)
   ========================================================= */

document.querySelectorAll("img[data-fallback]").forEach(img => {
    img.addEventListener("error", function () {
        if (this.src !== this.dataset.fallback) {
            this.src = this.dataset.fallback;
        }
    });
});

/* =========================================================
   INICIALIZAÇÃO
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("ias_dark_theme") === "1") applyDarkTheme(true);
    if (localStorage.getItem("ias_high_contrast") === "1") applyHighContrast(true);
    updateFontSize(fontSize);
    showIA("chatgpt");
});
