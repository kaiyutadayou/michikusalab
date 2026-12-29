(() => {
  const todayJst = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit"
  }).format(new Date());
  const events = (Array.isArray(window.MICHIKUSA_EVENTS) ? window.MICHIKUSA_EVENTS : []).map((event) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(event.date || "")) return event;
    const status = event.date === todayJst ? "today" : (event.date > todayJst ? "upcoming" : "past");
    return { ...event, status };
  });
  const profileUrl = "https://www.instagram.com/michikusa_lab.miyazaki/";
  const fallbackImage = "assets/images/michikusa-lab-icon.jpg";

  const escapeHtml = (value = "") => String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

  const byDateDesc = (a, b) => String(b.date || "").localeCompare(String(a.date || ""));
  const byDateAsc = (a, b) => String(a.date || "").localeCompare(String(b.date || ""));

  function eventCard(event, options = {}) {
    const image = event.image || fallbackImage;
    const instagram = event.instagram || profileUrl;
    const alt = event.imageAlt || `${event.title}の画像`;
    const meta = [event.dateLabel, event.venue, event.fee].filter(Boolean).join(" / ");
    const categories = Array.isArray(event.categories) ? event.categories.join(" ") : "";
    const featuredClass = options.featured ? " event-card--featured" : "";

    return `
      <article class="event-card${featuredClass}" data-categories="${escapeHtml(categories)}">
        <a class="event-card__image" href="${escapeHtml(instagram)}" target="_blank" rel="noopener" aria-label="${escapeHtml(event.title)}のInstagram投稿を開く">
          <img src="${escapeHtml(image)}" alt="${escapeHtml(alt)}" loading="lazy">
          <span class="event-card__tape" aria-hidden="true"></span>
        </a>
        <div class="event-card__body">
          <div class="event-card__topline">
            <span class="event-card__label">${escapeHtml(event.status === "today" ? "本日開催" : (event.categoryLabel || "イベント"))}</span>
            <time datetime="${escapeHtml(event.date || "")}">${escapeHtml(event.dateLabel || "")}</time>
          </div>
          <h3>${escapeHtml(event.title)}</h3>
          ${options.hideMeta ? "" : `<p class="event-card__meta">${escapeHtml(meta)}</p>`}
          <p>${escapeHtml(event.summary || "")}</p>
          <div class="event-card__actions">
            ${event.applyUrl && event.status !== "past" ? `<a class="apply-link" href="${escapeHtml(event.applyUrl)}" target="_blank" rel="noopener">申込フォーム</a>` : ""}
            <a class="instagram-link" href="${escapeHtml(instagram)}" target="_blank" rel="noopener">
              <span class="instagram-link__mark" aria-hidden="true"></span>
              Instagramで見る
            </a>
          </div>
        </div>
      </article>`;
  }

  function renderList(selector, list, options = {}) {
    document.querySelectorAll(selector).forEach((container) => {
      if (!list.length) {
        container.innerHTML = `<p class="empty-note">${escapeHtml(options.emptyText || "今お知らせできるイベントはありません。")}</p>`;
        return;
      }
      container.innerHTML = list.map((event, index) => eventCard(event, {
        ...options,
        featured: Boolean(options.featureFirst && index === 0)
      })).join("");
    });
  }

  const upcoming = events.filter((event) => event.status === "upcoming" || event.status === "today").sort(byDateAsc);
  const past = events.filter((event) => event.status === "past").sort(byDateDesc);

  renderList('[data-event-list="upcoming"]', upcoming, {
    emptyText: "次のイベントが決まったら、ここでお知らせします。"
  });
  renderList('[data-event-list="next"]', upcoming.slice(0, 1), {
    featureFirst: true,
    emptyText: "次のイベントが決まったら、ここでお知らせします。"
  });
  renderList('[data-event-list="past"]', past);
  renderList('[data-event-list="latest"]', past.slice(0, 3));
  renderList('[data-event-list="news"]', [...upcoming, ...past].sort(byDateDesc).slice(0, 6), {
    hideMeta: true
  });

  const menuButton = document.querySelector("[data-menu-button]");
  const nav = document.querySelector("[data-nav]");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const filterButtons = document.querySelectorAll("[data-filter]");
  const pastCards = document.querySelectorAll('[data-event-list="past"] .event-card');
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
      pastCards.forEach((card) => {
        const categories = (card.dataset.categories || "").split(" ");
        card.hidden = filter !== "all" && !categories.includes(filter);
      });
    });
  });

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });
})();
