// Internationalization System
const translations = {
  "pt-BR": {
    // Header
    "header.logo": "IE",
    "header.theme.light": "Tema claro",
    "header.theme.dark": "Tema escuro",

    // Nav
    "nav.about": "Sobre",
    "nav.skills": "Habilidades",
    "nav.projects": "Projetos",
    "nav.contact": "Contato",

    // Hero Section
    "hero.status": "Disponível para projetos",
    "hero.name": "Igor Elias",
    "hero.tagline.1": "Desenvolvedor Frontend",
    "hero.tagline.2": "Desenvolvedor Fullstack",
    "hero.tagline.3": "Desenvolvedor React & Vue",
    "hero.description.1":
      "Transformo ideias em produtos digitais com interfaces modernas e backends em Supabase.",
    "hero.description.2":
      "Construo aplicações completas, da interface à arquitetura de dados, com foco em desempenho, código limpo e boa experiência de uso.",
    "hero.btn.projects": "Ver Projetos",
    "hero.btn.cv": "Baixar CV",
    "hero.btn.contact": "Contato",
    "hero.social.github": "GitHub",
    "hero.social.linkedin": "LinkedIn",
    "hero.social.email": "Email",
    "hero.scroll": "Role para baixo",
    "hero.card.stack.title": "Stack",
    "hero.card.deliver.title": "Entrego",
    "hero.card.deliver.1": "UI responsiva",
    "hero.card.deliver.2": "Código limpo",
    "hero.card.deliver.3": "Prazo cumprido",
    "hero.card.status.title": "Status",
    "hero.card.status.badge": "Open",
    "hero.card.status.1": "Freelance",
    "hero.card.status.2": "Remoto",
    "hero.card.status.3": "Tempo integral",
    "hero.card.quality.title": "Qualidade",
    "hero.card.quality.1": "Código componentizado",
    "hero.card.quality.2": "Arquitetura modular",
    "hero.card.quality.3": "Revisão de código",

    // About Section
    "about.title": "Sobre mim",
    "about.subtitle":
      "Quem sou, o que já construí e as ferramentas que uso no dia a dia.",
    "about.role": "Desenvolvedor <strong>Fullstack</strong>",
    "about.text.1":
      "Sou <strong>Desenvolvedor Fullstack</strong> e transformo ideias em soluções práticas e eficientes. Construo sistemas com arquitetura modular, código limpo e foco em desempenho e manutenção.",
    "about.location.country": "Brasil, Rio Grande do Norte",
    "about.location.remote": "Trabalho remoto",
    "about.timeline.title": "Trajetória",
    "about.timeline.2025": "2025 – hoje",
    "about.timeline.2025.text":
      "Desenvolvimento fullstack com arquitetura modular, código limpo e foco em desempenho",
    "about.timeline.2023": "2023",
    "about.timeline.2023.text":
      "Experiência prática prévia com No-Code e prototipagem ágil",
    "about.timeline.2021": "2021",
    "about.timeline.2021.text":
      "Início da trajetória tecnológica com JavaScript e o ecossistema Frontend",
    "about.stack.title": "Stack",
    "about.stack.frontend": "Frontend",
    "about.stack.backend": "Backend",
    "about.stack.tools": "Ferramentas",
    "about.cta": "Vamos conversar",
    // Skills Section
    "skills.title": "Habilidades & Tecnologias",
    "skills.subtitle":
      "Tecnologias e ferramentas que utilizo para criar soluções modernas",
    "skills.ia.title": "IA Estruturada",
    "skills.ia.badge": "Diferencial",
    "skills.ia.description":
      "Desenvolvimento de software com suporte de inteligência artificial",
    "skills.ia.text":
      "<strong>Abordagem única:</strong> Utilizo IA como copiloto para estruturar sistemas modulares, escaláveis e bem arquitetados.",
    "skills.ia.feature.1": "Arquitetura Componentizada",
    "skills.ia.feature.1.desc": "Estruturação modular e escalável",
    "skills.ia.feature.2": "Aprendizado Contínuo",
    "skills.ia.feature.2.desc": "Crescimento técnico constante",
    "skills.ia.feature.3": "Code Review Assistido",
    "skills.ia.feature.3.desc": "Refatoração com suporte de IA",
    "skills.ia.feature.4": "Workflow Integrado",
    "skills.ia.feature.4.desc": "IA no processo de desenvolvimento",
    "skills.frontend.title": "Desenvolvimento Frontend",
    "skills.frontend.desc": "Interfaces modernas e responsivas",
    "skills.backend.title": "Backend & BaaS",
    "skills.backend.desc": "APIs, banco de dados e infraestrutura",
    "skills.tools.title": "Ferramentas Essenciais",
    "skills.tools.desc": "Workflow otimizado",
    "skills.learning.title": "Aprendendo Atualmente",
    "skills.learning.desc": "Sempre em evolução, explorando novas tecnologias",

    // Projects Section
    "projects.title": "Meus Projetos",
    "projects.subtitle":
      "Aplicações completas desenvolvidas com arquitetura escalável e foco na experiência real do usuário.",
    "projects.badge": "Trabalhos Selecionados",
    "projects.title.line1": "Mais do que um portfólio.",
    "projects.title.line2": "Soluções que entregam resultado.",
    "projects.scroll": "Role para explorar",
    "projects.status.completed": "Concluído",
    "projects.status.development": "Em Desenvolvimento",
    "projects.modal.challenge": "Desafio",
    "projects.modal.solution": "Solução",
    "projects.modal.results": "Resultados",
    "projects.modal.features": "Funcionalidades",
    "projects.modal.view": "Ver Projeto",
    "projects.modal.github": "GitHub",
    "projects.button.access": "Acessar Projeto",

    // Contact Section
    "contact.title": "Vamos Conversar?",
    "contact.subtitle":
      "Estou sempre aberto a novas oportunidades e projetos interessantes",
    "contact.info.title": "Informações de Contato",
    "contact.email": "Email",
    "contact.whatsapp": "WhatsApp",
    "contact.linkedin": "LinkedIn",
    "contact.location": "Localização",
    "contact.location.city": "Santa Maria - RN, Brasil",
    "contact.location.remote": "Disponível para trabalho remoto",
    "contact.available": "Disponível para novos projetos",
    "contact.available.text":
      "Atualmente aceitando freelances e oportunidades de trabalho em desenvolvimento Frontend e Fullstack.",
    "contact.form.title": "Envie uma Mensagem",
    "contact.form.name": "Nome",
    "contact.form.name.placeholder": "Seu nome completo",
    "contact.form.email": "Email",
    "contact.form.email.placeholder": "seu.email@exemplo.com",
    "contact.form.type": "Tipo de Projeto",
    "contact.form.type.placeholder": "Selecione o tipo de projeto",
    "contact.form.type.fullstack": "Aplicação Web Fullstack",
    "contact.form.type.frontend": "Desenvolvimento Frontend",
    "contact.form.type.other": "Outro",
    "contact.form.message": "Mensagem",
    "contact.form.message.placeholder": "Descreva seu projeto ou dúvida...",
    "contact.form.submit": "Enviar Mensagem",
    "contact.form.sending": "Enviando...",
    "contact.form.whatsapp": "WhatsApp",
    "contact.form.success.title": "Mensagem enviada com sucesso!",
    "contact.form.success.text": "Retornarei o contato em breve. Obrigado!",

    // Footer
    "footer.rights": "Todos os direitos reservados.",

    // Projects
    "projects.cardapio-digital.title": "Cardápio Digital - Sistema de Pedidos Online",
    "projects.cardapio-digital.description":
      "Plataforma interativa de cardápio digital com seleção de categorias, carrinho dinâmico e integração completa para pedidos.",
    "projects.petbath.title": "PetBath - Sistema de Agendamento",
    "projects.petbath.description":
      "Sistema completo para gerenciamento de serviços de banho e cuidados para pets com interface intuitiva e responsiva.",
    "projects.webiagenda.title":
      "WebiAgenda - Sistema de Agendamento Inteligente",
    "projects.webiagenda.description":
      "Sistema moderno e intuitivo para gerenciamento de agendamentos com dashboard interativo.",
    "projects.barbearia-landing.title": "Landing Page - Barbearia Premium",
    "projects.barbearia-landing.description":
      "Landing page moderna e responsiva para barbearia com sistema de agendamento online e apresentação dos serviços.",
    "projects.button.access": "Acessar Projeto",
  },

  en: {
    // Header
    "header.logo": "IE",
    "header.theme.light": "Light theme",
    "header.theme.dark": "Dark theme",

    // Nav
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",

    // Hero Section
    "hero.status": "Available for projects",
    "hero.name": "Igor Elias",
    "hero.tagline.1": "Frontend Developer",
    "hero.tagline.2": "Fullstack Developer",
    "hero.tagline.3": "React & Vue Developer",
    "hero.description.1":
      "I turn ideas into digital products with modern interfaces and Supabase backends.",
    "hero.description.2":
      "I build complete applications, from the interface to the data architecture, focused on performance, clean code and a great user experience.",
    "hero.btn.projects": "View Projects",
    "hero.btn.cv": "Download CV",
    "hero.btn.contact": "Contact",
    "hero.social.github": "GitHub",
    "hero.social.linkedin": "LinkedIn",
    "hero.social.email": "Email",
    "hero.scroll": "Scroll down",
    "hero.card.stack.title": "Stack",
    "hero.card.deliver.title": "Deliverables",
    "hero.card.deliver.1": "Responsive UI",
    "hero.card.deliver.2": "Clean code",
    "hero.card.deliver.3": "On-time delivery",
    "hero.card.status.title": "Status",
    "hero.card.status.badge": "Open",
    "hero.card.status.1": "Freelance",
    "hero.card.status.2": "Remote",
    "hero.card.status.3": "Full-time",
    "hero.card.quality.title": "Quality",
    "hero.card.quality.1": "Componentized code",
    "hero.card.quality.2": "Modular architecture",
    "hero.card.quality.3": "Code review",

    // About Section
    "about.title": "About me",
    "about.subtitle": "Who I am, what I've built and the tools I use every day.",
    "about.role": "<strong>Fullstack</strong> Developer",
    "about.text.1":
      "I am a <strong>Fullstack Developer</strong> who turns ideas into practical, efficient solutions. I build systems with modular architecture, clean code and a focus on performance and maintainability.",
    "about.location.country": "Brazil, Rio Grande do Norte",
    "about.location.remote": "Remote work",
    "about.timeline.title": "Journey",
    "about.timeline.2025": "2025 – now",
    "about.timeline.2025.text":
      "Fullstack development with modular architecture, clean code and a focus on performance",
    "about.timeline.2023": "2023",
    "about.timeline.2023.text":
      "Previous practical experience with No-Code and agile prototyping",
    "about.timeline.2021": "2021",
    "about.timeline.2021.text":
      "Beginning of the tech journey with JavaScript and the Frontend ecosystem",
    "about.stack.title": "Stack",
    "about.stack.frontend": "Frontend",
    "about.stack.backend": "Backend",
    "about.stack.tools": "Tools",
    "about.cta": "Let's talk",
    // Skills Section
    "skills.title": "Skills & Technologies",
    "skills.subtitle":
      "Technologies and tools I use to create modern solutions",
    "skills.ia.title": "Structured AI",
    "skills.ia.badge": "Differentiator",
    "skills.ia.description": "AI-assisted development",
    "skills.ia.text":
      "<strong>Unique approach:</strong> I structure projects correctly using AI as a support tool in componentized and modular development.",
    "skills.ia.feature.1": "Componentized Architecture",
    "skills.ia.feature.1.desc": "Modular and scalable structuring",
    "skills.ia.feature.2": "Continuous Learning",
    "skills.ia.feature.2.desc": "Constant technical growth",
    "skills.ia.feature.3": "Assisted Code Review",
    "skills.ia.feature.3.desc": "Refactoring with AI support",
    "skills.ia.feature.4": "Integrated Workflow",
    "skills.ia.feature.4.desc": "AI in the development process",
    "skills.frontend.title": "Frontend Development",
    "skills.frontend.desc": "Modern and responsive interfaces",
    "skills.backend.title": "Backend & BaaS",
    "skills.backend.desc": "APIs, databases and infrastructure",
    "skills.tools.title": "Essential Tools",
    "skills.tools.desc": "Optimized workflow",
    "skills.learning.title": "Currently Learning",
    "skills.learning.desc": "Always evolving, exploring new technologies",

    // Projects Section
    "projects.title": "My Projects",
    "projects.subtitle":
      "Complete applications built with scalable architecture and focus on real user experience.",
    "projects.badge": "Selected Works",
    "projects.title.line1": "More than a portfolio.",
    "projects.title.line2": "Solutions that deliver results.",
    "projects.scroll": "Scroll to explore",
    "projects.status.completed": "Completed",
    "projects.status.development": "In Development",
    "projects.modal.challenge": "Challenge",
    "projects.modal.solution": "Solution",
    "projects.modal.results": "Results",
    "projects.modal.features": "Features",
    "projects.modal.view": "View Project",
    "projects.modal.github": "GitHub",
    "projects.button.access": "Access Project",

    // Contact Section
    "contact.title": "Let's Talk?",
    "contact.subtitle":
      "I am always open to new opportunities and interesting projects",
    "contact.info.title": "Contact Information",
    "contact.email": "Email",
    "contact.whatsapp": "WhatsApp",
    "contact.linkedin": "LinkedIn",
    "contact.location": "Location",
    "contact.location.city": "Santa Maria - RN, Brazil",
    "contact.location.remote": "Available for remote work",
    "contact.available": "Available for new projects",
    "contact.available.text":
      "Currently accepting freelance and job opportunities in Frontend and Fullstack development.",
    "contact.form.title": "Send a Message",
    "contact.form.name": "Name",
    "contact.form.name.placeholder": "Your full name",
    "contact.form.email": "Email",
    "contact.form.email.placeholder": "your.email@example.com",
    "contact.form.type": "Project Type",
    "contact.form.type.placeholder": "Select project type",
    "contact.form.type.fullstack": "Fullstack Web Application",
    "contact.form.type.frontend": "Frontend Development",
    "contact.form.type.other": "Other",
    "contact.form.message": "Message",
    "contact.form.message.placeholder": "Describe your project or question...",
    "contact.form.submit": "Send Message",
    "contact.form.sending": "Sending...",
    "contact.form.whatsapp": "WhatsApp",
    "contact.form.success.title": "Message sent successfully!",
    "contact.form.success.text": "I will get back to you soon. Thank you!",

    // Footer
    "footer.rights": "All rights reserved.",

    // Projects
    "projects.cardapio-digital.title": "Digital Menu - Online Ordering System",
    "projects.cardapio-digital.description":
      "Interactive digital menu platform with category filtering, dynamic shopping cart and seamless order checkout.",
    "projects.petbath.title": "PetBath - Scheduling System",
    "projects.petbath.description":
      "Complete system for managing pet grooming and care services with intuitive and responsive interface.",
    "projects.webiagenda.title": "WebiAgenda - Smart Scheduling System",
    "projects.webiagenda.description":
      "Modern and intuitive system for appointment management with interactive dashboard.",
    "projects.barbearia-landing.title": "Landing Page - Premium Barbershop",
    "projects.barbearia-landing.description":
      "Modern and responsive landing page for barbershop with online booking system and service presentation.",
    "projects.button.access": "Access Project",
  },
};

// I18n Manager
const I18n = {
  currentLang: "en",

  init() {
    this.detectLanguage();
    this.setupLanguageToggle();
    this.translate();
    if (this.currentLang !== "pt-BR") {
      setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent("languageChange", { detail: { lang: this.currentLang } })
        );
      }, 50);
    }
  },

  detectLanguage() {
    // Check if language is saved in localStorage
    const savedLang = localStorage.getItem("language");
    if (savedLang) {
      this.currentLang = savedLang;
      console.log("Idioma carregado do localStorage:", savedLang);
      return;
    }

    // Detect user's location/language
    const userLang = navigator.language || navigator.userLanguage;
    console.log("Idioma do navegador:", userLang);

    // If Brazilian Portuguese, use pt-BR, otherwise use English
    if (userLang.startsWith("pt-BR") || userLang.startsWith("pt")) {
      this.currentLang = "pt-BR";
    } else {
      this.currentLang = "en";
    }

    console.log("Idioma definido:", this.currentLang);
    localStorage.setItem("language", this.currentLang);
  },

  setLanguage(lang) {
    console.log("Trocando idioma para:", lang);
    this.currentLang = lang;
    localStorage.setItem("language", lang);
    this.translate();

    // Update typewriter
    if (window.typewriterInstance) {
      window.typewriterInstance.updateTexts(this.getTypewriterTexts());
    }

    // Disparar evento para componentes (Projects, HeroVisual, etc.)
    window.dispatchEvent(
      new CustomEvent("languageChange", { detail: { lang } })
    );

    // Reinitialize Lucide icons after language change
    if (typeof lucide !== "undefined") {
      setTimeout(() => lucide.createIcons(), 50);
    }
  },

  t(key) {
    return translations[this.currentLang][key] || key;
  },

  getTypewriterTexts() {
    return [
      this.t("hero.tagline.1"),
      this.t("hero.tagline.2"),
      this.t("hero.tagline.3"),
    ];
  },

  translate() {
    console.log("Traduzindo para:", this.currentLang);

    // Update HTML lang attribute
    document.documentElement.lang = this.currentLang;

    // Translate all elements with data-i18n attribute
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.getAttribute("data-i18n");
      const translation = this.t(key);

      if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
        if (element.placeholder !== translation) element.placeholder = translation;
      } else if (element.tagName === "OPTION") {
        if (element.textContent.trim() !== translation.trim()) element.textContent = translation;
      } else if (element.hasAttribute("data-i18n-html")) {
        // Para HTML, comparamos de forma mais flexível ou apenas aplicamos se necessário
        if (element.innerHTML.trim() !== translation.trim()) element.innerHTML = translation;
      } else {
        // O ponto chave: comparar usando .trim() para ignorar espaços do HTML
        if (element.textContent.trim() !== translation.trim()) {
          element.textContent = translation;
        }
      }
    });

    // Update language toggle button
    this.updateLanguageToggle();
  },

  setupLanguageToggle() {
    const langToggle = document.getElementById("lang-toggle");
    if (langToggle) {
      langToggle.addEventListener("click", () => {
        const newLang = this.currentLang === "pt-BR" ? "en" : "pt-BR";
        this.setLanguage(newLang);
      });
    }
  },

  updateLanguageToggle() {
    const langToggle = document.getElementById("lang-toggle");
    if (langToggle) {
      // Mostra o idioma ATUAL (não o próximo)
      langToggle.textContent = this.currentLang === "pt-BR" ? "PT" : "EN";
      langToggle.setAttribute(
        "aria-label",
        this.currentLang === "pt-BR"
          ? "Mudar para Inglês"
          : "Switch to Portuguese",
      );
    }
  },
};

// Initialize on DOM load
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => I18n.init());
} else {
  I18n.init();
}

// Export for use in other modules
window.I18n = I18n;
