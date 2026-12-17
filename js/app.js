(() => {
  "use strict";

  // Endereço público do sistema. Altere aqui se o domínio mudar.
  const SITE_URL = "https://projeto-eco.ifhost.gru.br";
  const URL_SITE_BASE = "https://projeto-eco.ifhost.gru.br/s08s7sy3g79sdfc654refvg/entrar";
  const header = document.getElementById("site-header");
  const app = document.getElementById("app");
  const footer = document.getElementById("site-footer");

  // HTML base: o conteúdo principal é criado e inserido pelo JavaScript.
  const el = (tag, className, content) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  };

  const externalLink = (label, href, className = "btn btn-primary") => {
    const a = el("a", className, label);
    a.href = href;
    if (href.startsWith("https://") || href.startsWith("http://")) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  };

  const sectionHeading = (kicker, title, description) => {
    const wrap = el("div", "section-heading");
    wrap.append(el("p", "section-kicker", kicker), el("h2", "", title));
    if (description) wrap.append(el("p", "", description));
    return wrap;
  };

  const card = (icon, title, description) => {
    const article = el("article", "card reveal");
    article.append(el("div", "card-icon", icon), el("h3", "", title), el("p", "", description));
    return article;
  };

  const section = (id, kicker, title, description, content, extraClass = "") => {
    const wrap = el("section", `section ${extraClass}`.trim());
    wrap.id = id;
    wrap.append(sectionHeading(kicker, title, description), content);
    return wrap;
  };

  function renderHeader() {
    const bar = el("div", "topbar");
    const nav = el("div", "nav-wrap");
    const brand = el("a", "brand");
    brand.href = "#top";
    const logo = el("img", "brand-mark");
    logo.src = "../img/logo.png";
    logo.alt = "";
    brand.append(logo, el("span", "", "ecompartilhar"));
    const toggle = el("button", "menu-toggle", "☰");
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Abrir menu");
    toggle.setAttribute("aria-expanded", "false");
    const links = el("nav", "nav-links");
    links.setAttribute("aria-label", "Navegação da apresentação");
    [
      ["O projeto", "#projeto"], ["A pesquisa", "#pesquisa"], ["Como funciona", "#funcionamento"],
      ["Tecnologia", "#tecnologia"]
    ].forEach(([label, href]) => {
      const a = el("a", "", label);
      a.href = href;
      links.append(a);
    });
    const actions = el("div", "nav-actions");
    actions.append(externalLink("Acessar plataforma ↗", SITE_URL, "btn btn-primary"));
    nav.append(brand, toggle, links, actions);
    bar.append(nav);
    header.replaceChildren(bar);
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
    links.addEventListener("click", event => {
      if (event.target.closest("a")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      }
    });
  }

  function renderHero() {
    const hero = el("section", "hero");
    hero.id = "top";
    const inner = el("div", "container");
    const content = el("div", "hero-inner");
    content.append(
      el("p", "eyebrow", "Projeto Integrador III · IFSP — Campus Guarulhos"),
      el("h1", "", "Plantas que aproximam <span>pessoas.</span>"),
      el("p", "hero-copy", "Uma plataforma digital criada para incentivar a conservação ambiental por meio da troca e da doação de plantas, conectando pessoas que desejam compartilhar e continuar cultivando."),
    );
    // O destaque do título contém marcação; é construído de forma explícita e segura.
    const title = content.querySelector("h1");
    title.replaceChildren(document.createTextNode("Plantas que aproximam "));
    const accent = el("span", "", "pessoas.");
    title.append(accent);
    const actions = el("div", "hero-actions");
    actions.append(externalLink("Conhecer a plataforma ↗", SITE_URL), externalLink("Conheça o projeto ↓", "#projeto", "btn btn-outline"));
    content.append(actions, el("p", "hero-note", "Tecnologia, sustentabilidade e colaboração em um só ambiente."));
    const link = el("a", "acess", "acessar a plataforma");
    link.href = URL_SITE_BASE;
    link.target = "_blank";
    inner.append(content);
    hero.append(inner);
    inner.append(link);
    return hero;
  }

  function renderIntroStrip() {
    const strip = el("div", "intro-strip");
    const inner = el("div", "container intro-strip-inner");
    [
      ["Origem local", "Uma questão observada nos arredores da cidade de Guarulhos."],
      ["Propósito coletivo", "Aproximar quem oferece plantas da quem esta disposto à recebe-las ou trocá-las."],
      ["Solução web", "Um ambiente digital para publicar, explorar e compartilhar informações."]
    ].forEach(([title, text]) => {
      const item = el("div", "intro-stat");
      item.append(el("strong", "", title), el("span", "", text));
      inner.append(item);
    });
    strip.append(inner);
    return strip;
  }

  function renderContent() {
    const root = el("div", "container");

    const about = el("div", "panel reveal");
    about.append(
      el("p", "", "O Ecompartilhar é um projeto de pesquisa e desenvolvimento de uma aplicação web que busca facilitar o compartilhamento de plantas e acessórios de jardinagem. A ideia surgiu da observação de situações em que plantas e jardins ficam sem manutenção quando um imóvel é colocado à venda, para aluguel ou permanece desocupado."),
      el("p", "", "Em vez de deixar que plantas em boas condições sejam esquecidas ou descartadas, a plataforma oferece um ponto de encontro para pessoas interessadas em doar, trocar, encontrar e continuar cuidando desses itens."),
      el("p", "", "A proposta combina conservação ambiental, colaboração entre moradores e inclusão digital, por meio de uma interface organizada e de uso simples.")
    );
    root.append(section("projeto", "01 · Apresentação", "O que é o Ecompartilhar?", "Uma iniciativa que transforma uma situação cotidiana em uma oportunidade de colaboração.", about));

    const problemGrid = el("div", "grid grid-3");
    problemGrid.append(
      card("🏡", "Imóveis desocupados", "Casas à venda, para alugar ou em transição podem passar períodos sem manutenção de jardins e áreas verdes."),
      card("🪴", "Mudanças de endereço", "Nem sempre é possível levar todas as plantas para uma nova residência, mesmo quando elas ainda podem ser cuidadas."),
      card("🔎", "Falta de conexão", "Pessoas dispostas a receber ou cuidar de plantas nem sempre conseguem encontrar quem deseja doar ou trocar.")
    );
    root.append(section("problema", "02 · Contexto", "O problema que motivou a pesquisa", "A investigação começou com observações no bairro do Gopoúva e em regiões próximas, em Guarulhos.", problemGrid));

    const solutionGrid = el("div", "grid grid-2");
    solutionGrid.append(
      card("🎁", "Doações", "Permite divulgar plantas e acessórios que podem ganhar um novo destino e continuar sendo utilizados."),
      card("🔄", "Trocas", "Cria oportunidades para que pessoas com interesses em comum combinem a troca de plantas e itens de jardinagem."),
      card("📚", "Dicas e informações", "Reúne orientações sobre cuidados com plantas, ajudando a compartilhar conhecimento."),
      card("👥", "Comunidade", "Facilita a aproximação entre pessoas e incentiva atitudes colaborativas em torno do cuidado com o verde.")
    );
    root.append(section("solucao", "03 · Proposta", "Uma solução digital com propósito ambiental", "O sistema não realiza a troca física: ele organiza as publicações e facilita o contato entre as pessoas.", solutionGrid));

    const steps = el("div", "steps");
    [
      ["Acessar", "Entrar na plataforma e explorar as publicações disponíveis."],
      ["Publicar", "Cadastrar uma planta, adicionar descrição e imagem e indicar doação ou troca."],
      ["Explorar", "Consultar o feed, conhecer as opções e localizar publicações de interesse."],
      ["Conectar", "Consultar as informações disponibilizadas e combinar diretamente com quem anunciou."]
    ].forEach(([title, text], i) => {
      const item = el("article", "step reveal");
      item.append(el("span", "step-number", String(i + 1)), el("h3", "", title), el("p", "", text));
      steps.append(item);
    });
    root.append(section("funcionamento", "04 · Utilização", "Como funciona na prática?", "O fluxo foi pensado para ser direto: publicar, encontrar e entrar em contato.", steps));

    const research = el("div", "panel reveal");
    const callout = el("div", "research-callout");
    callout.append(
      el("p", "", "O projeto adota a metodologia de "),
      el("strong", "", "Pesquisa-Ação"),
      el("p", "", "Esse método aproxima a investigação da prática: o problema é observado, as necessidades são levantadas, uma solução é desenvolvida e os resultados podem ser avaliados com a participação e o retorno das pessoas envolvidas.")
    );
    research.append(callout);
    const timeline = el("div", "timeline");
    [
      ["Observar", "Identificar situações de abandono de plantas e jardins e compreender o contexto local."],
      ["Investigar", "Levantar necessidades e possibilidades junto às pessoas relacionadas ao problema."],
      ["Planejar e desenvolver", "Definir funcionalidades e construir a aplicação com tecnologias web."],
      ["Testar e aprimorar", "Avaliar fluxos de uso, identificar dificuldades e ajustar a solução a partir do retorno recebido."]
    ].forEach(([label, text]) => {
      const item = el("div", "timeline-item");
      item.append(el("div", "timeline-label", label), (() => {
        const body = el("div");
        body.append(el("h3", "", label), el("p", "", text));
        return body;
      })());
      timeline.append(item);
    });
    research.append(timeline);
    root.append(section("pesquisa", "05 · Pesquisa", "Da observação à melhoria contínua", "A pesquisa não se limita à construção do software: ela também considera o problema real e a experiência de uso.", research));

    const objectives = el("div", "grid grid-2");
    objectives.append(
      card("🎯", "Objetivo geral", "Desenvolver uma aplicação web que facilite o compartilhamento de informações sobre trocas e doações de plantas e acessórios de jardim, incentivando a sustentabilidade e uma comunidade colaborativa."),
      card("🧭", "Objetivos específicos", "Investigar as causas do abandono; projetar uma interface clara; aproximar pessoas interessadas; disponibilizar publicações e informações; e avaliar a experiência de uso.")
    );
    root.append(section("objetivos", "06 · Direcionamento", "Objetivos do projeto", "A tecnologia é o instrumento; a continuidade do cuidado com as plantas é o propósito.", objectives));

    const impact = el("div", "grid grid-3");
    impact.append(
      card("🌿", "Ambiental", "Incentiva o reaproveitamento de plantas e acessórios e pode reduzir descartes desnecessários."),
      card("🤝", "Comunitário", "Facilita conexões entre pessoas com interesses em comum e estimula iniciativas locais."),
      card("💻", "Inclusão digital", "Propõe uma experiência web organizada, responsiva e compreensível para diferentes níveis de familiaridade com tecnologia.")
    );
    const impactWrap = el("div");
    impactWrap.append(impact);
    const ods = el("div", "ods");
    [
      ["ODS 3", "Saúde e bem-estar"],
      ["ODS 11", "Cidades e comunidades sustentáveis"],
      ["ODS 15", "Vida terrestre"]
    ].forEach(([a, b]) => {
      const item = el("div", "ods-item");
      item.append(el("strong", "", a), el("span", "", b));
      ods.append(item);
    });
    impactWrap.append(el("p", "section-kicker", "Relação com os Objetivos de Desenvolvimento Sustentável"), ods);
    root.append(section("impacto", "07 · Relevância", "Impactos que vão além das plantas", "A proposta dialoga com dimensões ambientais, sociais e educacionais.", impactWrap));

    const technologyPanel = el("div", "panel reveal");
    technologyPanel.append(
      el("p", "", "A plataforma foi desenvolvida com tecnologias voltadas à criação de interfaces web, processamento no servidor e armazenamento das informações.")
    );
    const technologies = el("div", "tech-list");
    [
      "HTML5", "CSS3", "JavaScript", "PHP", "MySQL / MariaDB",
      "jQuery", "Bootstrap", "Fetch API / AJAX"
    ].forEach(name => technologies.append(el("span", "tech", name)));
    technologyPanel.append(technologies);
    root.append(section(
      "tecnologia",
      "08 · Desenvolvimento",
      "Tecnologias utilizadas",
      "Ferramentas que dão suporte à construção e ao funcionamento da plataforma.",
      technologyPanel
    ));

    const limits = el("div", "panel reveal");
    limits.append(
      el("p", "", "O Ecompartilhar funciona como um meio de divulgação e aproximação. A plataforma não transporta plantas, não executa a troca presencial e não substitui serviços públicos ou a manutenção de imóveis."),
      el("p", "", "A concretização de uma doação ou troca depende do contato e do acordo entre as pessoas envolvidas. O impacto ambiental esperado está relacionado ao incentivo ao reaproveitamento e à continuidade do cuidado.")
    );
    root.append(section("escopo", "09 · Escopo e responsabilidade", "O que a plataforma faz — e o que não faz", "Delimitar o papel do sistema ajuda a apresentar a proposta com clareza.", limits));

    const cta = el("section", "cta");
    cta.append(
      el("p", "eyebrow", "Faça parte dessa iniciativa"),
      el("h2", "", "Uma planta pode encontrar um novo começo."),
      el("p", "", "Conheça a plataforma, explore as publicações e descubra como a tecnologia pode aproximar pessoas em torno de um objetivo comum."),
      externalLink("Visitar o Ecompartilhar ↗", SITE_URL)
    );
    root.append(cta);
    return root;
  }

  function renderFooter() {
    const wrap = el("footer");
    wrap.append(
      el("p", "", "Projeto Integrador III · Instituto Federal de São Paulo — Campus Guarulhos"),
      el("p", "", "Ecompartilhar · Incentivando a conservação ambiental por meio da troca e doação de plantas"),
      el("p", "", "Apresentação institucional independente — sem conexão com o banco de dados.")
    );
    footer.replaceChildren(wrap);
  }

  function setupInteractions() {
    // Menu mobile: eventos e classes controlados com jQuery.
    $(document).on("click", ".menu-toggle", function () {
      const $toggle = $(this);
      const $links = $(".nav-links");
      const open = !$links.hasClass("open");
      $links.toggleClass("open", open);
      $toggle.attr("aria-expanded", String(open)).text(open ? "✕" : "☰");
    });

    $(document).on("click", ".nav-links a", function () {
      $(".nav-links").removeClass("open");
      $(".menu-toggle").attr("aria-expanded", "false").text("☰");
    });

    // Rolagem suave para as seções internas.
    $(document).on("click", 'a[href^="#"]', function (event) {
      const target = $(this).attr("href");
      if (target && target.length > 1 && $(target).length) {
        event.preventDefault();
        $("html, body").stop().animate({ scrollTop: $(target).offset().top - 82 }, 550);
      }
    });

    // Animação de entrada dos blocos conforme aparecem na tela.
    const revealVisible = () => {
      const windowBottom = $(window).scrollTop() + $(window).height();
      $(".reveal:not(.is-visible)").each(function () {
        if ($(this).offset().top < windowBottom - 35) {
          $(this).addClass("is-visible");
        }
      });
    };
    $(window).on("scroll.ecompartilhar resize.ecompartilhar", function () {
      revealVisible();
      $("#back-top").toggleClass("visible", $(window).scrollTop() > 500);
    });
    revealVisible();

    $("#back-top").on("click", function () {
      $("html, body").stop().animate({ scrollTop: 0 }, 600);
    });
  }

  function init() {
    renderHeader();
    app.replaceChildren(renderHero(), renderIntroStrip(), renderContent());
    renderFooter();
    setupInteractions();
  }

  init();

})();
