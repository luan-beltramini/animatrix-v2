// ============================================================
// ANIMATRIX v2 — script.js
// Desenvolvido para: SENAI — Análise e Desenvolvimento de Sistemas
// Conceitos aplicados: const/let, operador ternário, &&, arrays de objetos
// ============================================================

// ── BANCO DE DADOS (const — não muda) ────────────────────────
const animes = [
  {
    id: 1,
    nome: "Fullmetal Alchemist: Brotherhood",
    genero: "ação",
    nota: 9.7,
    censura: 14,
    episodios: 64,
    linkImagem: "img/fullmet.jpg",
    resumo: "Dois irmãos alquimistas buscam a Pedra Filosofal para recuperar seus corpos, enfrentando segredos sombrios do governo e da criação.",
    curiosidade: "FMA: Brotherhood segue o mangá original de Hiromu Arakawa de perto. A série foi relançada em 2009 após o primeiro anime de 2003 ter divergido do mangá por falta de material."
  },
  {
    id: 2,
    nome: "Attack on Titan",
    genero: "ação",
    nota: 9.5,
    censura: 18,
    episodios: 87,
    linkImagem: "img/attack.jpg",
    resumo: "A humanidade vive atrás de muros gigantes para se proteger dos Titãs, criaturas que devoram humanos. Eren Yeager jura exterminá-los após uma tragédia.",
    curiosidade: "O criador Hajime Isayama revelou que o design dos Titãs foi inspirado por um bêbado em uma loja de conveniência que o aterrorizou pela sua imprevisibilidade."
  },
  {
    id: 3,
    nome: "Naruto Shippuden",
    genero: "shonen",
    nota: 9.1,
    censura: 12,
    episodios: 500,
    linkImagem: "img/naruto.jpg",
    resumo: "Naruto, um jovem ninja com uma raposa de nove caudas selada em seu corpo, luta para se tornar Hokage e salvar seu amigo Sasuke das trevas.",
    curiosidade: "Naruto Shippuden tem mais de 40% de episódios de relleno (não-canônicos). O mangá original tem apenas 72 volumes, mas o anime foi esticado para mais de 500 episódios."
  },
  {
    id: 4,
    nome: "Death Note",
    genero: "psicológico",
    nota: 9.2,
    censura: 16,
    episodios: 37,
    linkImagem: "img/death.png",
    resumo: "Light Yagami encontra um caderno sobrenatural capaz de matar qualquer pessoa. Ele decide usá-lo para criar um mundo sem crime, enquanto o gênio L tenta desmascarará-lo.",
    curiosidade: "Light Yagami foi originalmente chamado de 'Taro Yamada', um nome japonês genérico equivalente a 'João Ninguém'. O nome foi mudado para soar mais carismático."
  },
  {
    id: 5,
    nome: "One Piece",
    genero: "aventura",
    nota: 9.3,
    censura: 12,
    episodios: 1100,
    linkImagem: "img/piece.jpg",
    resumo: "Monkey D. Luffy e sua tripulação de piratas navegam pelo Grand Line em busca do lendário tesouro 'One Piece' e do título de Rei dos Piratas.",
    curiosidade: "One Piece é o mangá mais vendido da história, com mais de 530 milhões de cópias. Eiichiro Oda cria o mangá praticamente sozinho, com equipe mínima, dormindo apenas 3 horas por noite."
  },
  {
    id: 6,
    nome: "Demon Slayer",
    genero: "ação",
    nota: 9.2,
    censura: 14,
    episodios: 55,
    linkImagem: "img/demon.jpg",
    resumo: "Tanjiro Kamado torna-se um caçador de demônios após sua família ser massacrada e sua irmã ser transformada em um. Ele busca cura para ela e vingança.",
    curiosidade: "O filme Demon Slayer: Mugen Train se tornou o filme mais lucrativo do Japão de todos os tempos, arrecadando mais de 40 bilhões de ienes — superando O Viagem de Chihiro, de Miyazaki."
  },
  {
    id: 7,
    nome: "Steins;Gate",
    genero: "psicológico",
    nota: 9.6,
    censura: 16,
    episodios: 24,
    linkImagem: "img/gate.jpg",
    resumo: "Rintarou Okabe, um cientista excêntrico, descobre acidentalmente como enviar mensagens ao passado. Ao alterar a linha do tempo, enfrenta consequências devastadoras e irreversíveis.",
    curiosidade: "Steins;Gate é baseado em uma visual novel e referencia a teoria real de John Titor, um suposto viajante do tempo que fez previsões em fóruns de internet nos anos 2000."
  },
  {
    id: 8,
    nome: "Hunter x Hunter",
    genero: "aventura",
    nota: 9.4,
    censura: 14,
    episodios: 148,
    linkImagem: "img/hunter.jpg",
    resumo: "Gon Freecss descobre que seu pai, dado como morto, é um lendário Hunter. Para encontrá-lo, Gon embarca em uma jornada e descobre um mundo de perigos e maravilhas.",
    curiosidade: "O autor Yoshihiro Togashi é famoso pelas longas hiatos do mangá, chegando a ficar anos sem publicar. Sua esposa é a criadora de Sailor Moon, tornando-os o casal de mangakás mais famoso do Japão."
  },
  {
    id: 9,
    nome: "Neon Genesis Evangelion",
    genero: "psicológico",
    nota: 8.7,
    censura: 16,
    episodios: 26,
    linkImagem: "img/eva.png",
    resumo: "Em 2015, após um cataclismo global, adolescentes pilotam robôs gigantes para lutar contra criaturas chamadas Anjos. Shinji Ikari enfrenta traumas pessoais e existenciais profundos.",
    curiosidade: "NGE foi feito com orçamento cortado drasticamente nos episódios finais. Os últimos dois episódios são quase inteiramente feitos de cenas estáticas e diálogos — e se tornaram icônicos justamente por isso."
  },
  {
    id: 10,
    nome: "Dragon Ball Z",
    genero: "shonen",
    nota: 8.8,
    censura: 10,
    episodios: 291,
    linkImagem: "img/dragon.jpg",
    resumo: "Goku e seus aliados protegem a Terra de vilões cada vez mais poderosos, enquanto ele busca superar seus próprios limites e se tornar o guerreiro mais forte do universo.",
    curiosidade: "A icônica transformação Super Saiyajin foi criada porque Akira Toriyama estava cansado de colorir o cabelo escuro de Goku — cabelo loiro é mais fácil para os assistentes colorirem."
  },
  {
    id: 11,
    nome: "Sword Art Online",
    genero: "fantasia",
    nota: 8.4,
    censura: 14,
    episodios: 50,
    linkImagem: "img/sao.jpg",
    resumo: "Dez mil jogadores ficam presos em um MMORPG de realidade virtual. A única saída é vencer o jogo — mas morrer no jogo significa morrer na vida real.",
    curiosidade: "SAO foi publicado originalmente no Syosetu, site de publicação amadora japonês, em 2002. O autor Reki Kawahara escreveu como hobby, sem esperar que se tornaria um dos animes mais conhecidos do mundo."
  },
  {
    id: 12,
    nome: "Violet Evergarden",
    genero: "fantasia",
    nota: 9.0,
    censura: 12,
    episodios: 13,
    linkImagem: "img/violet.webp",
    resumo: "Violet Evergarden, ex-soldada, torna-se escritora de cartas automática e vai aprendendo a entender as emoções humanas e o significado das últimas palavras ditas por quem ela amava.",
    curiosidade: "A Kyoto Animation produziu o anime em homenagem às vítimas do trágico incêndio criminoso em seus estúdios em 2019, que matou 36 pessoas. O filme sequência foi dedicado a elas."
  },
  {
    id: 13,
    nome: "NieR:Automata Ver1.1a",
    genero: "ação",
    nota: 8.6,
    censura: 16,
    episodios: 25,
    linkImagem: "img/nier.jpg",
    resumo: "Em um futuro distante, androides humanoides lutam contra máquinas alienígenas pela sobrevivência da humanidade. 2B e 9S enfrentam batalhas devastadoras e questionam o próprio propósito de sua existência.",
    curiosidade: "O anime é baseado no aclamado jogo de 2017 da PlatinumGames e Yoko Taro. O jogo ficou famoso por ter múltiplos finais — incluindo o 'Ending E', que só é desbloqueado com ajuda de outros jogadores online."
  },
  {
    id: 14,
    nome: "Frieren: Beyond Journey's End",
    genero: "fantasia",
    nota: 9.4,
    censura: 12,
    episodios: 28,
    linkImagem: "img/frieren.avif",
    resumo: "Frieren, uma elfa maga praticamente imortal, embarca em uma nova jornada após a morte de seus companheiros de aventura. Ela reflete sobre o peso do tempo, a memória dos que perdeu e o que significa conhecer verdadeiramente alguém.",
    curiosidade: "Frieren venceu o Manga Taisho Award e se tornou um dos animes mais bem avaliados de todos os tempos no MyAnimeList logo após sua estreia. O mangá foi criado por Kanehito Yamada e Tsukasa Abe, inicialmente publicado na Weekly Shonen Sunday."
  },
  {
    id: 15,
    nome: "Made in Abyss",
    genero: "aventura",
    nota: 9.0,
    censura: 16,
    episodios: 25,
    linkImagem: "img/abyss.jpg",
    resumo: "Riko, uma jovem exploradora, desce ao Abismo — um buraco misterioso e perigoso cheio de relíquias antigas — em busca de sua mãe desaparecida. Acompanhada do robô Reg, ela enfrenta criaturas e segredos cada vez mais sombrios conforme desce.",
    curiosidade: "Made in Abyss é conhecido por seu contraste brutal entre sua aparência fofa e seu conteúdo extremamente sombrio. O criador Akihito Tsukushi revelou que o design do Abismo foi inspirado em uma cratera de mina real no Japão."
  }
];

// ── ESTADO DA APLICAÇÃO (let — muda com interação) ───────────
let userAge = 0;
let activeFilter = "todos";
let filteredAnimes = [];

// ── REFERÊNCIAS DO DOM ────────────────────────────────────────
const ageGate      = document.getElementById("ageGate");
const ageInput     = document.getElementById("ageInput");
const ageBtn       = document.getElementById("ageBtn");
const ageWarn      = document.getElementById("ageWarn");
const catalog      = document.getElementById("catalog");
const grid         = document.getElementById("grid");
const userAgeDsp   = document.getElementById("userAgeDisplay");
const catalogCounter = document.getElementById("catalogCounter");
const filterBtns   = document.querySelectorAll(".filter-btn");
const modalOverlay = document.getElementById("modalOverlay");
const modalClose   = document.getElementById("modalClose");
const modalContent = document.getElementById("modalContent");

// ── FUNÇÕES AUXILIARES ────────────────────────────────────────

/**
 * Retorna a cor do card de acordo com a nota.
 * Usa OPERADOR TERNÁRIO.
 */
function corDaNota(nota) {
  return nota >= 9.5 ? "#00e5ff"
       : nota >= 9.0 ? "#7b3fff"
       : nota >= 8.5 ? "#f59e0b"
       : "#6b7280";
}

/**
 * Retorna a classe CSS do badge de censura.
 */
function classeCensura(censura) {
  const mapa = { 0: "badge-L", 10: "badge-10", 12: "badge-12", 14: "badge-14", 16: "badge-16", 18: "badge-18" };
  return mapa[censura] || "badge-14";
}

/**
 * Retorna rótulo da censura — OPERADOR TERNÁRIO encadeado.
 */
function labelCensura(censura) {
  return censura === 0  ? "Livre"
       : censura === 10 ? "+10"
       : censura === 12 ? "+12"
       : censura === 14 ? "+14"
       : censura === 16 ? "+16"
       : "+18";
}

/**
 * Verifica se o card é PREMIUM.
 * PORTA LÓGICA &&: nota > 9 E episódios > 100.
 */
function isPremium(anime) {
  return anime.nota > 9 && anime.episodios > 100;
}

/**
 * Verifica se o usuário pode ver o conteúdo.
 */
function podeVer(anime) {
  return userAge >= anime.censura;
}

// ── RENDERIZAÇÃO DE CARDS ─────────────────────────────────────

function renderGrid(lista) {
  grid.innerHTML = "";

  // Atualiza contador
  catalogCounter.textContent = `Exibindo ${lista.length} de ${animes.length} animes`;

  if (lista.length === 0) {
    grid.innerHTML = `<div class="empty-state"><p>Nenhum anime encontrado para este gênero.</p></div>`;
    return;
  }

  lista.forEach((anime, index) => {
    const card = criarCard(anime, index);
    grid.appendChild(card);
  });
}

function criarCard(anime, index) {
  const card = document.createElement("div");
  const liberado = podeVer(anime);
  const premium  = isPremium(anime);
  const cor      = corDaNota(anime.nota);

  // Classes CSS dinâmicas
  card.className = `card${premium ? " premium" : ""}`;
  card.style.animationDelay = `${index * 0.06}s`;

  // ── MEDIA ─────────────────────────────────────────────────
  const mediaClass = liberado ? "" : "blurred";
  const isVideo = anime.linkImagem.includes("youtube");

  const mediaHTML = isVideo
    ? `<iframe src="${anime.linkImagem}" allowfullscreen></iframe>`
    : `<img src="${anime.linkImagem}" alt="${anime.nome}" loading="lazy" />`;

  const restricaoBadge = !liberado
    ? `<div class="card__restricted-badge">
         <span>🔞</span>
         <p>CONTEÚDO<br>RESTRITO</p>
       </div>`
    : "";

  // ── SCORE (operador ternário para cor) ────────────────────
  const scoreHTML = `<span class="card__score" style="background:${cor}20;color:${cor};border:1px solid ${cor}40;">
    ★ ${anime.nota}
  </span>`;

  // ── RESUMO (blur se restrito) ─────────────────────────────
  const resumoClass = liberado ? "card__resumo" : "card__resumo blurred";
  const resumoTexto = liberado ? anime.resumo : "Conteúdo Restrito";

  // ── VOCÊ SABIA (blur se restrito) ─────────────────────────
  const sabiaClass  = liberado ? "card__sabia" : "card__sabia blurred";
  const sabiaTexto  = liberado ? anime.curiosidade : "Desbloqueie ao atingir a idade mínima.";

  card.innerHTML = `
    <div class="card__media ${mediaClass}">
      ${mediaHTML}
      ${scoreHTML}
      ${restricaoBadge}
    </div>
    <div class="card__body">
      <div class="card__header">
        <h3 class="card__title">${anime.nome}</h3>
        <span class="card__genre">${anime.genero}</span>
      </div>
      <div class="card__meta-row">
        <span class="card__censura">
          <span class="${classeCensura(anime.censura)}">${labelCensura(anime.censura)}</span>
        </span>
        <span class="card__episodes">📺 ${anime.episodios} eps.</span>
      </div>
      <p class="${resumoClass}">${resumoTexto}</p>
      <div class="${sabiaClass}">
        <strong>💡 Você sabia?</strong>
        <p>${sabiaTexto}</p>
      </div>
    </div>
  `;

  // Click abre modal (apenas se conteúdo liberado)
  card.addEventListener("click", () => {
    if (liberado) abrirModal(anime);
  });

  return card;
}

// ── MODAL ─────────────────────────────────────────────────────

function abrirModal(anime) {
  const isVideo = anime.linkImagem.includes("youtube");
  const mediaHTML = isVideo
    ? `<iframe src="${anime.linkImagem}" allowfullscreen></iframe>`
    : `<img src="${anime.linkImagem}" alt="${anime.nome}" />`;

  const cor = corDaNota(anime.nota);
  const premiumBadge = isPremium(anime)
    ? `<span style="background:linear-gradient(135deg,#ffb300,#ff6f00);color:#000;font-family:var(--font-title);font-size:11px;padding:4px 12px;border-radius:20px;">★ PREMIUM</span>`
    : "";

  modalContent.innerHTML = `
    <div class="modal__media">${mediaHTML}</div>
    <h2 class="modal__title">${anime.nome}</h2>
    <div class="modal__row">
      <span class="${classeCensura(anime.censura)}" style="font-family:var(--font-title);font-size:12px;">${labelCensura(anime.censura)}</span>
      <span style="font-size:13px;color:${cor};">★ ${anime.nota}</span>
      <span style="font-size:13px;color:var(--accent3);">${anime.genero}</span>
      <span style="font-size:13px;color:var(--muted);">📺 ${anime.episodios} episódios</span>
      ${premiumBadge}
    </div>
    <div class="modal__section">
      <h4>Sinopse</h4>
      <p>${anime.resumo}</p>
    </div>
    <div class="modal__section">
      <h4>💡 Você sabia?</h4>
      <p>${anime.curiosidade}</p>
    </div>
  `;

  modalOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function fecharModal() {
  modalOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", fecharModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) fecharModal();
});

// ── FILTROS ───────────────────────────────────────────────────

function aplicarFiltro(filtro) {
  activeFilter = filtro;

  filteredAnimes = filtro === "todos"
    ? [...animes]
    : animes.filter(a => a.genero === filtro);

  renderGrid(filteredAnimes);
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    aplicarFiltro(btn.dataset.filter);
  });
});

// ── AGE GATE ──────────────────────────────────────────────────

function entrar() {
  const valor = parseInt(ageInput.value);

  if (isNaN(valor) || valor < 1 || valor > 99) {
    ageWarn.textContent = "⚠ Insira uma idade válida entre 1 e 99.";
    return;
  }

  userAge = valor;
  ageWarn.textContent = "";

  // Exibe catálogo
  ageGate.style.display = "none";
  catalog.style.display = "block";
  userAgeDsp.textContent = userAge;

  // Renderiza com filtro inicial
  aplicarFiltro("todos");
}

ageBtn.addEventListener("click", entrar);

ageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") entrar();
});
