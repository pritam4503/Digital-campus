document.addEventListener("DOMContentLoaded", () => {
  const notices = [
    {
      id: 1,
      title: "Academic Session Update",
      category: "Academic",
      date: "15 December 2026",
      dateParts: ["15", "Dec"],
      priority: "Important",
      description: "Students are advised to stay updated regarding academic activities, class schedules and important institutional announcements for the ongoing academic session. Please regularly check the college notice board for further information.",
      attachment: { name: "Notice_517.pdf", href: "assets/notice-pdfs/Notice_517.pdf" }
    },
    {
      id: 2,
      title: "Semester Examination Preparation Notice",
      category: "Examination",
      date: "12 December 2026",
      dateParts: ["12", "Dec"],
      priority: "Important",
      description: "Students are encouraged to complete their academic preparation and stay informed about examination schedules, guidelines and related updates. Further examination-related information will be communicated through official college channels.",
      attachment: { name: "notice-03.pdf", href: "assets/notice-pdfs/notice-03.pdf" }
    },
    {
      id: 3,
      title: "Training and Placement Registration Update",
      category: "Placement",
      date: "10 December 2026",
      dateParts: ["10", "Dec"],
      priority: "Important",
      description: "Students interested in upcoming training and placement opportunities are encouraged to stay connected with the Training and Placement Cell. Updates regarding registration, eligibility and recruitment activities will be shared through official announcements."
    },
    {
      id: 4,
      title: "Technical Workshop and Innovation Activities",
      category: "Technical Events",
      date: "08 December 2026",
      dateParts: ["08", "Dec"],
      priority: "Normal",
      description: "Students are encouraged to participate in technical workshops, practical learning sessions and innovation-oriented activities. These activities aim to strengthen technical knowledge, creativity and practical problem-solving skills.",
      attachment: { name: "Notice_515_TECHYUG26.pdf", href: "assets/notice-pdfs/Notice_515_TECHYUG26.pdf" }
    },
    {
      id: 5,
      title: "Student Participation in Technical Events",
      category: "Technical Events",
      date: "05 December 2026",
      dateParts: ["05", "Dec"],
      priority: "Normal",
      description: "Students interested in participating in technical competitions, project exhibitions and collaborative learning activities are encouraged to follow upcoming event announcements and registration details."
    },
    {
      id: 6,
      title: "Important Academic Guidelines for Students",
      category: "Academic",
      date: "02 December 2026",
      dateParts: ["02", "Dec"],
      priority: "Normal",
      description: "All students are advised to follow academic guidelines, maintain discipline and remain informed about classroom activities, academic schedules and institutional instructions."
    },
    {
      id: 7,
      title: "Important Student Information and Updates",
      category: "General Announcements",
      date: "28 November 2026",
      dateParts: ["28", "Nov"],
      priority: "Normal",
      description: "Students are requested to regularly check the digital notice board for important institutional announcements, student-related information and updates concerning various college activities."
    },
    {
      id: 8,
      title: "Campus Activities and Student Engagement",
      category: "General Announcements",
      date: "25 November 2026",
      dateParts: ["25", "Nov"],
      priority: "Normal",
      description: "Students are encouraged to actively participate in campus activities, cultural programmes, sports events and other student engagement initiatives to develop teamwork, leadership and interpersonal skills."
    }
  ];

  const grid = document.querySelector("#notice-grid");
  const board = document.querySelector("#notice-board");
  const detail = document.querySelector("#notice-detail");
  const search = document.querySelector("#notice-search");
  const priority = document.querySelector("#priority-filter");
  const empty = document.querySelector("#empty-state");
  const summary = document.querySelector("#result-summary");
  let activeCategory = "All";

  const escapeHtml = (value) => String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

  const getFilteredNotices = () => {
    const term = search.value.trim().toLowerCase();
    return notices.filter((notice) =>
      (activeCategory === "All" || notice.category === activeCategory) &&
      (priority.value === "All" || notice.priority === priority.value) &&
      (!term || notice.title.toLowerCase().includes(term))
    );
  };

  const renderNotices = () => {
    const filtered = getFilteredNotices();
    grid.innerHTML = filtered.map((notice) => `
      <article class="notice-card ${notice.priority === "Important" ? "important" : ""}" data-notice-id="${notice.id}">
        <time class="notice-date" datetime="${notice.date}">
          <strong>${notice.dateParts[0]}</strong>
          <span>${notice.dateParts[1]}</span>
        </time>
        <div class="notice-card-content">
          <div class="notice-label-row">
            <span class="category-label">${escapeHtml(notice.category)}</span>
            <span class="priority-badge ${notice.priority === "Important" ? "important" : ""}">${escapeHtml(notice.priority)}</span>
          </div>
          <h3>${escapeHtml(notice.title)}</h3>
          <p>${escapeHtml(notice.description)}</p>
          <button class="open-notice" type="button" data-open-notice="${notice.id}" aria-label="View details for ${escapeHtml(notice.title)}">View Notice Details →</button>
        </div>
      </article>
    `).join("");
    summary.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "notice" : "notices"}`;
    empty.hidden = filtered.length !== 0;
    grid.hidden = filtered.length === 0;
  };

  const clearFilters = () => {
    search.value = "";
    priority.value = "All";
    activeCategory = "All";
    document.querySelectorAll("[data-category]").forEach((button) => {
      const active = button.dataset.category === "All";
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    renderNotices();
  };

  const showDetail = (id) => {
    const notice = notices.find((item) => item.id === Number(id));
    if (!notice) return;
    document.querySelector("#detail-title").textContent = notice.title;
    document.querySelector("#detail-date").textContent = notice.date;
    document.querySelector("#detail-category").textContent = notice.category;
    document.querySelector("#detail-description").textContent = notice.description;
    const badge = document.querySelector("#detail-priority");
    badge.textContent = notice.priority;
    badge.className = `priority-badge ${notice.priority === "Important" ? "important" : ""}`;
    const attachment = document.querySelector("#detail-attachment");
    if (notice.attachment) {
      attachment.hidden = false;
      document.querySelector("#attachment-name").textContent = notice.attachment.name;
      document.querySelector("#attachment-link").href = notice.attachment.href;
    } else {
      attachment.hidden = true;
    }
    board.hidden = true;
    detail.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  grid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-open-notice]");
    const card = event.target.closest("[data-notice-id]");
    if (button) showDetail(button.dataset.openNotice);
    else if (card) showDetail(card.dataset.noticeId);
  });

  document.querySelector("#back-to-board").addEventListener("click", () => {
    detail.hidden = true;
    board.hidden = false;
    document.querySelector("#browse-title").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.querySelector("#category-filters").addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    document.querySelectorAll("[data-category]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderNotices();
  });

  search.addEventListener("input", renderNotices);
  priority.addEventListener("change", renderNotices);
  document.querySelector("#clear-filters").addEventListener("click", clearFilters);
  document.querySelector("#empty-clear").addEventListener("click", clearFilters);

  renderNotices();
});
