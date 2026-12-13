const NEWS_API_TOKEN = "cTQMaWA3Ic3FyCNmnJLeaLyWKPbzVhXYjjoGenoQ";
const NEWS_ENDPOINT = "https://api.thenewsapi.com/v1/news/top";

const CATEGORY_BADGES = {
  general: "secondary",
  tech: "primary",
  business: "warning",
  science: "info",
  sports: "danger",
  health: "success",
  entertainment: "dark",
  politics: "secondary"
};

// Expanded fallback articles so more stories appear across all categories
const SAMPLE_ARTICLES = [
  {
    uuid: "sample-1",
    title: "Next-Gen Chip Architecture Accelerates Edge AI Workloads",
    description: "Engineers introduced low-power processors aimed at running real-time vision and language tasks locally on devices.",
    url: "https://www.thenewsapi.com",
    image_url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    source: "Tech Wire",
    published_at: new Date().toISOString(),
    categories: ["tech"]
  },
  {
    uuid: "sample-2",
    title: "Regional Markets Rally on Clean Energy Grid Investments",
    description: "Utilities and institutional investors announced multi-year grid modernization projects across major hubs.",
    url: "https://www.thenewsapi.com",
    image_url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80",
    source: "Market Daily",
    published_at: new Date(Date.now() - 3600 * 1000 * 2).toISOString(),
    categories: ["business"]
  },
  {
    uuid: "sample-3",
    title: "Oceanographers Map Deep-Sea Thermal Vents in Pacific Basin",
    description: "Research vessels captured high-resolution sonar data revealing diverse microbial life thriving near hydrothermal vents.",
    url: "https://www.thenewsapi.com",
    image_url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    source: "Science Journal",
    published_at: new Date(Date.now() - 3600 * 1000 * 3).toISOString(),
    categories: ["science"]
  },
  {
    uuid: "sample-4",
    title: "Global Transit Authorities Expand Contactless Rail Ticketing",
    description: "Commuters across twelve metropolitan networks can now tap standard bank cards and phones at every gate.",
    url: "https://www.thenewsapi.com",
    image_url: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=800&q=80",
    source: "World Desk",
    published_at: new Date(Date.now() - 3600 * 1000 * 4).toISOString(),
    categories: ["general"]
  },
  {
    uuid: "sample-5",
    title: "Clinical Trial Shows Promise for Rapid Viral Diagnostics",
    description: "A portable microfluidic test delivered lab-grade accuracy in under fifteen minutes during multi-center trials.",
    url: "https://www.thenewsapi.com",
    image_url: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80",
    source: "Health Pulse",
    published_at: new Date(Date.now() - 3600 * 1000 * 5).toISOString(),
    categories: ["health"]
  },
  {
    uuid: "sample-6",
    title: "Championship Final Sets Streaming Viewership Record",
    description: "Overtime drama pushed global concurrent streams past previous tournament milestones.",
    url: "https://www.thenewsapi.com",
    image_url: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
    source: "Sports Weekly",
    published_at: new Date(Date.now() - 3600 * 1000 * 6).toISOString(),
    categories: ["sports"]
  },
  {
    uuid: "sample-7",
    title: "Independent Film Festival Announces Lineup of 40 Premieres",
    description: "Restored classics and debut international features headline next month's ten-day screening schedule.",
    url: "https://www.thenewsapi.com",
    image_url: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
    source: "Culture Beat",
    published_at: new Date(Date.now() - 3600 * 1000 * 7).toISOString(),
    categories: ["entertainment"]
  },
  {
    uuid: "sample-8",
    title: "Lawmakers Unveil Cross-Border Digital Privacy Framework",
    description: "Draft legislation proposes unified data portability rules and stricter consent standards for platforms.",
    url: "https://www.thenewsapi.com",
    image_url: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=800&q=80",
    source: "Capitol Report",
    published_at: new Date(Date.now() - 3600 * 1000 * 8).toISOString(),
    categories: ["politics"]
  },
  {
    uuid: "sample-9",
    title: "Open-Source Satellite Imagery Aids Coastal Erosion Tracking",
    description: "Researchers combined public radar passes to measure shoreline shifts at monthly intervals.",
    url: "https://www.thenewsapi.com",
    image_url: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80",
    source: "Earth Monitor",
    published_at: new Date(Date.now() - 3600 * 1000 * 9).toISOString(),
    categories: ["science", "tech"]
  },
  {
    uuid: "sample-10",
    title: "Port Logistics Hubs Adopt Autonomous Electric Yard Tractors",
    description: "Container terminals report faster turnaround times and lower diesel emissions following fleet upgrades.",
    url: "https://www.thenewsapi.com",
    image_url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    source: "Trade Ledger",
    published_at: new Date(Date.now() - 3600 * 1000 * 10).toISOString(),
    categories: ["business", "tech"]
  },
  {
    uuid: "sample-11",
    title: "Urban Green Corridors Reduce Summer Heat Island Temperatures",
    description: "City planners measured up to three degrees cooler street-level air along newly planted tree avenues.",
    url: "https://www.thenewsapi.com",
    image_url: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=800&q=80",
    source: "Civic Times",
    published_at: new Date(Date.now() - 3600 * 1000 * 11).toISOString(),
    categories: ["general", "science"]
  },
  {
    uuid: "sample-12",
    title: "Sleep Hygiene Study Links Consistent Wake Times to Focus",
    description: "Neurologists tracked daytime cognitive performance across 1,200 participants over six months.",
    url: "https://www.thenewsapi.com",
    image_url: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
    source: "Wellness Review",
    published_at: new Date(Date.now() - 3600 * 1000 * 12).toISOString(),
    categories: ["health"]
  },
  {
    uuid: "sample-13",
    title: "Youth Athletics Academies Expand Sports Science Analytics",
    description: "Wearable workload monitors help coaches tailor recovery schedules and prevent overuse injuries.",
    url: "https://www.thenewsapi.com",
    image_url: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80",
    source: "Stadium Desk",
    published_at: new Date(Date.now() - 3600 * 1000 * 13).toISOString(),
    categories: ["sports"]
  },
  {
    uuid: "sample-14",
    title: "Symphony Orchestras Live-Stream Rehearsals to Classrooms",
    description: "Music educators integrate interactive Q&A sessions with conductors into public school arts curricula.",
    url: "https://www.thenewsapi.com",
    image_url: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=800&q=80",
    source: "Arts & Stage",
    published_at: new Date(Date.now() - 3600 * 1000 * 14).toISOString(),
    categories: ["entertainment"]
  },
  {
    uuid: "sample-15",
    title: "Municipal Broadband Cooperatives Gain Bipartisan Backing",
    description: "Rural and suburban councils partner on open-access fiber networks to boost competition and speeds.",
    url: "https://www.thenewsapi.com",
    image_url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    source: "Policy Watch",
    published_at: new Date(Date.now() - 3600 * 1000 * 15).toISOString(),
    categories: ["politics", "tech"]
  },
  {
    uuid: "sample-16",
    title: "Modular Battery Recycling Plants Scale Up in Industrial Parks",
    description: "Automated disassembly lines recover over 95% of lithium and cobalt from retired electric vehicle packs.",
    url: "https://www.thenewsapi.com",
    image_url: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&w=800&q=80",
    source: "Industry Focus",
    published_at: new Date(Date.now() - 3600 * 1000 * 16).toISOString(),
    categories: ["business", "science"]
  },
  {
    uuid: "sample-17",
    title: "Public Libraries Launch Digital Archive Preservation Labs",
    description: "Community members can digitize historical photographs, newspapers, and cassette recordings free of charge.",
    url: "https://www.thenewsapi.com",
    image_url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
    source: "National Post",
    published_at: new Date(Date.now() - 3600 * 1000 * 17).toISOString(),
    categories: ["general"]
  },
  {
    uuid: "sample-18",
    title: "Next-Generation Weather Satellites Sharpen Storm Track Models",
    description: "Higher-frequency atmospheric sounders give coastal forecasters earlier insight into rapid intensification.",
    url: "https://www.thenewsapi.com",
    image_url: "https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=800&q=80",
    source: "Climate & Space",
    published_at: new Date(Date.now() - 3600 * 1000 * 18).toISOString(),
    categories: ["science"]
  }
];

let currentCategory = "all";
let currentSearch = "";
let currentPage = 1;
let loadedArticles = [];
const STORIES_PER_PAGE = 24;

function formatPublishedDate(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "Just now";
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function normalizeArticle(item, index) {
  const category = (Array.isArray(item.categories) && item.categories[0]) || currentCategory || "general";
  return {
    id: item.uuid || `news-${index}`,
    category: category.toLowerCase(),
    badge: CATEGORY_BADGES[category.toLowerCase()] || "secondary",
    title: item.title || "Untitled Story",
    description: item.description || item.snippet || "No summary available for this article.",
    url: item.url || "#",
    imageUrl: item.image_url || "https://placehold.co/800x450?text=No+Image",
    source: item.source || "TheNewsAPI",
    publishedAt: formatPublishedDate(item.published_at)
  };
}

function renderStatusBanner(message, variant = "info") {
  const grid = document.getElementById("news-grid");
  if (!grid) return;
  grid.innerHTML = `
    <div class="col-12">
      <div class="alert alert-${variant} mb-0" role="alert">${message}</div>
    </div>
  `;
}

function getFallbackArticles(category) {
  if (category === "all") return SAMPLE_ARTICLES;
  const filtered = SAMPLE_ARTICLES.filter((item) => (item.categories || []).includes(category));
  return filtered.length ? filtered : SAMPLE_ARTICLES;
}

function deduplicateArticles(articles) {
  const seen = new Set();
  return articles.filter((item, idx) => {
    const key = item.uuid || `${item.title}-${idx}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function renderLoadMoreControl(hasMore = true) {
  const grid = document.getElementById("news-grid");
  if (!grid) return;

  let wrapper = document.getElementById("load-more-stories-wrapper");
  if (!wrapper) {
    wrapper = document.createElement("div");
    wrapper.id = "load-more-stories-wrapper";
    wrapper.className = "d-flex justify-content-center align-items-center gap-3 mt-4 pt-2";
    grid.insertAdjacentElement("afterend", wrapper);
  }

  wrapper.innerHTML = `
    <button type="button" class="btn btn-outline-primary px-4 fw-semibold" id="loadMoreStoriesBtn" ${hasMore ? "" : "disabled"}>
      ${hasMore ? "Load More Stories" : "All Available Stories Loaded"}
    </button>
    <span class="text-muted small">Showing ${loadedArticles.length} stories</span>
  `;

  const loadMoreBtn = document.getElementById("loadMoreStoriesBtn");
  if (loadMoreBtn && hasMore) {
    loadMoreBtn.addEventListener("click", () => {
      loadNewsFeed(currentCategory, { append: true });
    });
  }
}

function renderArticles(rawArticles) {
  const grid = document.getElementById("news-grid");
  if (!grid) return;

  const articles = rawArticles.map(normalizeArticle).filter((article) => {
    if (!currentSearch) return true;
    const haystack = `${article.title} ${article.description} ${article.source} ${article.category}`.toLowerCase();
    return haystack.includes(currentSearch.toLowerCase());
  });

  if (!articles.length) {
    renderStatusBanner("No matching news articles found for the selected filter or search term.", "warning");
    return;
  }

  grid.innerHTML = articles
    .map(
      (article) => `
      <div class="col" data-category="${article.category}">
        <article class="card h-100 border-0 shadow-sm">
          <img
            src="${article.imageUrl}"
            class="card-img-top"
            style="height: 200px; object-fit: cover;"
            alt="${article.title}"
            loading="lazy"
            onerror="this.src='https://placehold.co/800x450?text=Image+Unavailable'"
          />
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge bg-${article.badge}-subtle text-${article.badge} text-capitalize">${article.category}</span>
              <small class="text-muted">${article.source}</small>
            </div>
            <h5 class="card-title fw-bold">${article.title}</h5>
            <p class="card-text text-muted small flex-grow-1">${article.description}</p>
            <a href="${article.url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-primary btn-sm mt-3 align-self-start">
              Read Article
            </a>
          </div>
          <div class="card-footer bg-transparent border-top-0 text-muted small">
            Published ${article.publishedAt}
          </div>
        </article>
      </div>
    `
    )
    .join("");
}

async function fetchNewsPage(category, page) {
  const params = new URLSearchParams({
    api_token: NEWS_API_TOKEN,
    language: "en",
    limit: String(STORIES_PER_PAGE),
    page: String(page)
  });

  if (category !== "all") {
    params.set("categories", category);
  }

  if (currentSearch) {
    params.set("search", currentSearch);
  }

  const response = await fetch(`${NEWS_ENDPOINT}?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  const payload = await response.json();
  return Array.isArray(payload.data) ? payload.data : [];
}

async function loadNewsFeed(category = "all", { append = false } = {}) {
  currentCategory = category;

  if (!append) {
    currentPage = 1;
    loadedArticles = [];
    renderStatusBanner("Loading news stories...", "info");
  } else {
    currentPage += 1;
    const btn = document.getElementById("loadMoreStoriesBtn");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Loading more...";
    }
  }

  if (!NEWS_API_TOKEN || NEWS_API_TOKEN === "YOUR_THENEWSAPI_TOKEN") {
    loadedArticles = getFallbackArticles(category);
    renderArticles(loadedArticles);
    renderLoadMoreControl(false);
    return;
  }

  try {
    // Fetch two pages in parallel on initial load so significantly more stories appear immediately
    let fetchedBatch = [];
    if (!append) {
      const [page1, page2] = await Promise.allSettled([
        fetchNewsPage(category, 1),
        fetchNewsPage(category, 2)
      ]);
      const p1Data = page1.status === "fulfilled" ? page1.value : [];
      const p2Data = page2.status === "fulfilled" ? page2.value : [];
      if (!p1Data.length && page1.status === "rejected") {
        throw page1.reason;
      }
      currentPage = p2Data.length ? 2 : 1;
      fetchedBatch = [...p1Data, ...p2Data];
    } else {
      fetchedBatch = await fetchNewsPage(category, currentPage);
    }

    // Top up with curated fallback stories if the API tier caps results per request
    const combined = deduplicateArticles([
      ...loadedArticles,
      ...fetchedBatch,
      ...(fetchedBatch.length < 12 ? getFallbackArticles(category) : [])
    ]);

    loadedArticles = combined;
    renderArticles(loadedArticles);
    renderLoadMoreControl(fetchedBatch.length > 0);
  } catch (error) {
    if (!append) {
      renderStatusBanner(`Unable to fetch live news (${error.message}). Showing sample articles.`, "warning");
      loadedArticles = getFallbackArticles(category);
      renderArticles(loadedArticles);
    }
    renderLoadMoreControl(false);
  }
}

function setActiveCategoryButton(activeBtn) {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("btn-primary", "active");
    btn.classList.add("btn-outline-primary");
  });
  activeBtn.classList.remove("btn-outline-primary");
  activeBtn.classList.add("btn-primary", "active");
}

document.addEventListener("DOMContentLoaded", () => {
  loadNewsFeed(currentCategory);

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveCategoryButton(btn);
      loadNewsFeed(btn.dataset.category || "all");
    });
  });

  const searchForm = document.querySelector('nav form[role="search"]');
  const searchInput = searchForm?.querySelector('input[type="search"]');
  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      currentSearch = searchInput.value.trim();
      loadNewsFeed(currentCategory);
    });
  }
});


// CHATBOX JAVASCRIPT (GEMINI API)
const CHAT_STORAGE_KEY = "webbed_news_chat_v1";
const AUTH_SESSION_KEY = "webbed_news_session_v1";
const GEMINI_KEY_STORAGE = "webbed_gemini_api_key";

const GEMINI_API_KEY = "AQ.Ab8RN6J6e3LhsvHDbLRWyN-pEuXB_nAb2afT3VEQUUY-DEiTWQ";
const GEMINI_MODEL = "gemini-3.5-flash-lite";
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

function getGeminiApiKey() {
  return (localStorage.getItem(GEMINI_KEY_STORAGE) || GEMINI_API_KEY || "").trim();
}

function getActiveReaderName() {
  try {
    const session = JSON.parse(localStorage.getItem(AUTH_SESSION_KEY));
    if (session?.name) return session.name;
  } catch {
  
  }

  try {
    const rawUser =
      localStorage.getItem("currentUser") ||
      sessionStorage.getItem("currentUser") ||
      localStorage.getItem("user");
    if (!rawUser) return "Guest";
    const parsed = JSON.parse(rawUser);
    return parsed.username || parsed.name || parsed.email || rawUser;
  } catch {
    return "Guest";
  }
}

function getChatHistory() {
  try {
    return JSON.parse(localStorage.getItem(CHAT_STORAGE_KEY)) || [
      {
        sender: "Webbed AI",
        role: "model",
        text: "Hi! Ask me to summarize or explain stories on this page, filter a category (like 'tech' or 'science'), or answer general questions.",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }
    ];
  } catch {
    return [];
  }
}

function saveChatHistory(messages) {
  localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-50)));
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderChatMessages() {
  const container = document.getElementById("chatMessages");
  if (!container) return;

  const messages = getChatHistory();
  container.innerHTML = messages
    .map(
      (msg) => `
      <div class="chat-msg ${msg.role === "user" ? "chat-msg-user" : "chat-msg-bot"}">
        <div class="chat-msg-meta">${escapeHtml(msg.sender)} • ${escapeHtml(msg.time)}</div>
        <div style="white-space: pre-wrap;">${escapeHtml(msg.text)}</div>
      </div>
    `
    )
    .join("");

  container.scrollTop = container.scrollHeight;
}

function getPageNewsContext() {
  const communityCards = Array.from(document.querySelectorAll("#user-news-grid .card"))
    .slice(0, 6)
    .map((card) => {
      const title = card.querySelector(".card-title")?.textContent?.trim() || "";
      const summary = card.querySelector(".card-text")?.textContent?.trim() || "";
      return `[Community] ${title}: ${summary}`;
    });

  const newsCards = Array.from(document.querySelectorAll("#news-grid .card"))
    .slice(0, 10)
    .map((card) => {
      const title = card.querySelector(".card-title")?.textContent?.trim() || "";
      const summary = card.querySelector(".card-text")?.textContent?.trim() || "";
      return `[News] ${title}: ${summary}`;
    });

  const combined = [...communityCards, ...newsCards];
  return combined.length ? combined.join("\n") : "No articles currently rendered.";
}

function handleLocalCommands(userText) {
  const lower = userText.toLowerCase().trim();
  const categories = ["general", "tech", "business", "science", "sports", "health", "entertainment", "politics"];

  if (lower.startsWith("show ") || lower.startsWith("filter ")) {
    const matchedCat = categories.find((cat) => lower.includes(cat));
    if (matchedCat) {
      const btn = document.querySelector(`.filter-btn[data-category="${matchedCat}"]`);
      if (btn) {
        btn.click();
        return `Switched the news feed to ${matchedCat.toUpperCase()} stories.`;
      }
    }
  }

  return null;
}

async function generateGeminiReply(history, userText) {
  const commandReply = handleLocalCommands(userText);
  if (commandReply) return commandReply;

  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return "No Gemini API key configured yet. Click the 'Key' button in the chat header to paste your Gemini API key.";
  }

  const recentTurns = history.slice(-10).map((msg) => ({
    role: msg.role === "user" ? "user" : "model",
    parts: [{ text: msg.text }]
  }));

  const systemInstructionText = [
    `You are Webbed AI, a helpful assistant on the news site "Webbed Page".`,
    `Active reader: ${getActiveReaderName()}. Active category filter: ${currentCategory}.`,
    `Keep answers concise, clear, and helpful. When asked about headlines or stories, reference the visible stories below:\n${getPageNewsContext()}`
  ].join("\n");

  const response = await fetch(`${GEMINI_ENDPOINT}?key=${encodeURIComponent(apiKey)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemInstructionText }]
      },
      contents: recentTurns,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 512
      }
    })
  });

  if (!response.ok) {
    let detail = `HTTP ${response.status}`;
    try {
      const errJson = await response.json();
      detail = errJson?.error?.message || detail;
    } catch {
      // ignore json parse failure
    }
    throw new Error(detail);
  }

  const data = await response.json();
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const replyText = parts
    .map((p) => p.text || "")
    .join("")
    .trim();

  return replyText || "I didn't receive a text response. Please try asking in another way.";
}

function initChatbox() {
  const toggleBtn = document.getElementById("chatToggleBtn");
  const closeBtn = document.getElementById("closeChatBtn");
  const clearBtn = document.getElementById("clearChatBtn");
  const keyBtn = document.getElementById("geminiKeyBtn");
  const keyBar = document.getElementById("geminiKeyBar");
  const keyInput = document.getElementById("geminiKeyInput");
  const saveKeyBtn = document.getElementById("saveGeminiKeyBtn");
  const panel = document.getElementById("chatboxPanel");
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  const sendBtn = document.getElementById("chatSendBtn");
  const userLabel = document.getElementById("chatUserLabel");

  if (!toggleBtn || !panel || !form || !input) return;

  if (userLabel) {
    userLabel.textContent = `Signed in as: ${getActiveReaderName()}`;
  }

  if (keyInput) {
    keyInput.value = getGeminiApiKey();
  }

  renderChatMessages();

  toggleBtn.addEventListener("click", () => {
    panel.classList.toggle("d-none");
    if (!panel.classList.contains("d-none")) {
      renderChatMessages();
      input.focus();
    }
  });

  closeBtn?.addEventListener("click", () => {
    panel.classList.add("d-none");
  });

  keyBtn?.addEventListener("click", () => {
    keyBar?.classList.toggle("d-none");
    if (keyBar && !keyBar.classList.contains("d-none")) {
      keyInput?.focus();
    }
  });

  saveKeyBtn?.addEventListener("click", () => {
    const val = (keyInput?.value || "").trim();
    if (val) {
      localStorage.setItem(GEMINI_KEY_STORAGE, val);
    } else {
      localStorage.removeItem(GEMINI_KEY_STORAGE);
    }
    keyBar?.classList.add("d-none");
  });

  clearBtn?.addEventListener("click", () => {
    localStorage.removeItem(CHAT_STORAGE_KEY);
    renderChatMessages();
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const history = getChatHistory();

    history.push({
      sender: getActiveReaderName(),
      role: "user",
      text,
      time: now
    });

    saveChatHistory(history);
    renderChatMessages();
    input.value = "";
    input.disabled = true;
    if (sendBtn) sendBtn.disabled = true;

    try {
      const botReply = await generateGeminiReply(history, text);
      const updated = getChatHistory();
      updated.push({
        sender: "Webbed AI",
        role: "model",
        text: botReply,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      });
      saveChatHistory(updated);
    } catch (error) {
      const updated = getChatHistory();
      updated.push({
        sender: "Webbed AI",
        role: "model",
        text: `Gemini API error: ${error.message}`,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      });
      saveChatHistory(updated);
    } finally {
      input.disabled = false;
      if (sendBtn) sendBtn.disabled = false;
      renderChatMessages();
      input.focus();
    }
  });
}

document.addEventListener("DOMContentLoaded", initChatbox);