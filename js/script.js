document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
  }

  const header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener("scroll", () => header.classList.toggle("sticky", window.scrollY > 90), { passive: true });
  }

  document.querySelectorAll(".read-more").forEach((button) => {
    button.addEventListener("click", () => {
      const extra = button.parentElement.querySelector(".notice-extra");
      const open = extra.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
      button.textContent = open ? "Show Less" : "Read More";
    });
  });

  const modal = document.querySelector("#detail-modal");
  const modalText = document.querySelector("#modal-text");
  document.querySelectorAll(".details-button").forEach((button) => {
    button.addEventListener("click", () => {
      if (!modal || !modalText) return;
      modalText.textContent = button.dataset.details || "";
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      modal.querySelector(".modal-close").focus();
    });
  });
  if (modal) {
    const closeModal = () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    };
    modal.querySelector(".modal-close")?.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => { if (event.target === modal) closeModal(); });
    document.addEventListener("keydown", (event) => { if (event.key === "Escape" && modal.classList.contains("open")) closeModal(); });
  }

  document.querySelector("#back-to-top")?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  document.querySelector("#theme-toggle")?.addEventListener("click", () => document.body.classList.toggle("dark"));
  document.querySelector("#increase-font")?.addEventListener("click", () => document.documentElement.style.fontSize = "18px");
  document.querySelector("#decrease-font")?.addEventListener("click", () => document.documentElement.style.fontSize = "16px");

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const lightbox = document.querySelector("#campus-lightbox");
  const lightboxImage = document.querySelector("#lightbox-image");
  const lightboxCaption = document.querySelector("#lightbox-caption");
  const galleries = {
    academic: [{ src: "assets/images/campus/academic-building/academic-building.jpeg", alt: "Academic building at GEC Gopalganj", caption: "Academic Building" }],
    auditorium: [{ src: "assets/images/campus/auditorium/auditorium.jpeg", alt: "Auditorium at GEC Gopalganj", caption: "Auditorium" }],
    "boys-hostel": [{ src: "assets/images/campus/boys-hostel/boys-hostel.jpeg", alt: "Boys hostel at GEC Gopalganj", caption: "Boys Hostel" }],
    badminton: [{ src: "assets/images/campus/badminton-court/badminton-court.jpeg", alt: "Badminton court at GEC Gopalganj", caption: "Badminton Court" }],
    entry: [
      { src: "assets/images/campus/other-facilities/entry gate.jpeg", alt: "Entrance gate at GEC Gopalganj", caption: "College Entrance Gate" },
      { src: "assets/images/campus/other-facilities/entry gate uper view.jpeg", alt: "Elevated view of the entrance gate at GEC Gopalganj", caption: "College Entrance Gate - Elevated View" }
    ]
  };
  let activeGallery = [];
  let activeIndex = 0;

  const showLightboxImage = () => {
    if (!lightboxImage || !lightboxCaption || !activeGallery.length) return;
    const photo = activeGallery[activeIndex];
    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.alt;
    lightboxCaption.textContent = photo.caption;
  };
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  };

  document.querySelectorAll("[data-gallery-open]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!lightbox) return;
      activeGallery = galleries[button.dataset.galleryOpen] || [];
      activeIndex = 0;
      showLightboxImage();
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      lightbox.querySelector(".lightbox-close")?.focus();
    });

    document.addEventListener("DOMContentLoaded", () => {
      if (!document.querySelector(".academic-hero")) return;

      const academicResources = [
        {
          id: "beu-btech-syllabus",
          title: "BEU B.Tech Syllabus Portal",
          branch: "All branches",
          batch: "All batches",
          semester: "All semesters",
          category: "Official Syllabus",
          url: "https://beu-bih.ac.in/academics/Syllabus/B.Tech",
          source: "Bihar Engineering University",
          status: "Official external source",
          download: false
        },
        {
          id: "beu-btech-programmes",
          title: "BEU B.Tech Programmes",
          branch: "All branches",
          batch: "All batches",
          semester: "All semesters",
          category: "Official Syllabus",
          url: "https://beu-bih.ac.in/academics/Program/B.Tech",
          source: "Bihar Engineering University",
          status: "Official external source",
          download: false
        }
      ];

      const state = { branch: "", batch: "", semester: "" };
      const $ = (selector) => document.querySelector(selector);
      const $$ = (selector) => [...document.querySelectorAll(selector)];

      const toast = (message) => {
        const element = $("#toast");
        if (!element) return;
        element.textContent = message;
        element.classList.add("show");
        window.setTimeout(() => element.classList.remove("show"), 2400);
      };

      const updateSelection = () => {
        $("#selection-summary").textContent =
          `Branch: ${state.branch || "Not selected"} · Batch: ${state.batch || "Not selected"} · Semester: ${state.semester || "Not selected"}`;
        $("#crumb-branch").textContent = state.branch || "Select Branch";
        $("#crumb-batch").textContent = state.batch || "Select Batch";
        $("#crumb-semester").textContent = state.semester || "Select Semester";

        const subjectResults = $("#subject-results");
        if (!subjectResults) return;
        if (!state.branch || !state.batch || !state.semester) {
          subjectResults.innerHTML = '<div class="empty-state">Select a branch, batch and semester to check curriculum availability. Subject names and codes are not shown until the applicable official curriculum is verified.</div>';
          return;
        }
        subjectResults.innerHTML =
          '<div class="empty-state">Pending Verification — the applicable branch, batch and semester curriculum could not be verified from supplied project data. Please consult the <a href="https://beu-bih.ac.in/academics/Syllabus/B.Tech" target="_blank" rel="noopener">official BEU syllabus source</a>.</div>';
      };

      $$(".branch-card").forEach((card) => card.addEventListener("click", () => {
        $$(".branch-card").forEach((item) => item.classList.remove("selected"));
        card.classList.add("selected");
        state.branch = card.dataset.branch;
        updateSelection();
        document.querySelector("#resource-browser")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }));

      $$("[data-batch]").forEach((button) => button.addEventListener("click", () => {
        $$("[data-batch]").forEach((item) => item.classList.remove("selected"));
        button.classList.add("selected");
        state.batch = button.dataset.batch;
        updateSelection();
      }));

      $$("[data-semester]").forEach((button) => button.addEventListener("click", () => {
        $$("[data-semester]").forEach((item) => item.classList.remove("selected"));
        button.classList.add("selected");
        state.semester = button.dataset.semester;
        updateSelection();
      }));

      $("#reset-academic")?.addEventListener("click", () => {
        state.branch = "";
        state.batch = "";
        state.semester = "";
        $$(".branch-card,.choice-grid button,.semester-grid button").forEach((item) => item.classList.remove("selected"));
        updateSelection();
      });

      const getBookmarks = () => {
        try { return JSON.parse(localStorage.getItem("gec-academic-bookmarks")) || []; }
        catch { return []; }
      };

      const setBookmarks = (ids) => localStorage.setItem("gec-academic-bookmarks", JSON.stringify(ids));

      const resourceMatches = (resource) => {
        const query = ($("#resource-query")?.value || "").trim().toLowerCase();
        const batch = $("#filter-batch")?.value || "";
        const branch = $("#filter-branch")?.value || "";
        const semester = $("#filter-semester")?.value || "";
        const category = $("#filter-category")?.value || "";
        const searchable = `${resource.title} ${resource.branch} ${resource.category} ${resource.source}`.toLowerCase();
        return (!query || searchable.includes(query))
          && (!batch || resource.batch === "All batches" || resource.batch === batch)
          && (!branch || resource.branch === "All branches" || resource.branch === branch)
          && (!semester || resource.semester === "All semesters" || resource.semester === semester)
          && (!category || resource.category === category);
      };

      const renderResources = (container = $("#resource-results"), onlySaved = false) => {
        if (!container) return;
        const saved = getBookmarks();
        let resources = academicResources.filter(resourceMatches);
        if (onlySaved) resources = resources.filter((resource) => saved.includes(resource.id));
        $("#resource-count") && ($("#resource-count").textContent = `${resources.length} resource${resources.length === 1 ? "" : "s"}`);
        if (!resources.length) {
          container.innerHTML = '<div class="empty-state">No Results Found. Try clearing or changing the filters.</div>';
          return;
        }
        container.innerHTML = resources.map((resource) => {
          const isSaved = saved.includes(resource.id);
          return `<article class="resource-card">
            <div class="resource-meta"><span>${resource.category}</span><span>${resource.status}</span></div>
            <h3>${resource.title}</h3>
            <p>Source: ${resource.source}</p>
            <div class="resource-actions">
              <a class="primary" href="${resource.url}" target="_blank" rel="noopener">View official source</a>
              ${resource.download ? '<a href="' + resource.url + '" download>Download</a>' : ""}
              <button type="button" class="bookmark-button ${isSaved ? "saved" : ""}" data-resource-id="${resource.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
            </div>
          </article>`;
        }).join("");
      };

      const refreshBookmarkButtons = () => {
        const saved = getBookmarks();
        $$(".bookmark-button").forEach((button) => {
          const active = saved.includes(button.dataset.resourceId);
          button.classList.toggle("saved", active);
          button.setAttribute("aria-pressed", String(active));
          button.textContent = active ? "Saved" : "Save";
        });
      };

      document.addEventListener("click", (event) => {
        const button = event.target.closest(".bookmark-button");
        if (!button) return;
        const saved = getBookmarks();
        const id = button.dataset.resourceId;
        const exists = saved.includes(id);
        setBookmarks(exists ? saved.filter((item) => item !== id) : [...saved, id]);
        refreshBookmarkButtons();
        renderSavedResources();
        toast(exists ? "Resource removed from saved items." : "Resource saved in this browser.");
      });

      const renderSavedResources = () => {
        const container = $("#bookmark-results");
        if (!container) return;
        const saved = getBookmarks();
        if (!saved.length) {
          container.innerHTML = '<div class="empty-state">No saved resources. Use “Save” on an available resource to keep it in this browser.</div>';
          return;
        }
        const previousFilters = ["#resource-query", "#filter-batch", "#filter-branch", "#filter-semester", "#filter-category"].map((selector) => $(selector));
        container.innerHTML = academicResources.filter((resource) => saved.includes(resource.id)).map((resource) =>
          `<article class="resource-card"><div class="resource-meta"><span>${resource.category}</span></div><h3>${resource.title}</h3><p>Source: ${resource.source}</p><div class="resource-actions"><a class="primary" href="${resource.url}" target="_blank" rel="noopener">View official source</a><button type="button" class="bookmark-button saved" data-resource-id="${resource.id}" aria-pressed="true">Saved</button></div></article>`
        ).join("");
      };

      ["#resource-query", "#filter-batch", "#filter-branch", "#filter-semester", "#filter-category"].forEach((selector) => {
        $(selector)?.addEventListener("input", () => renderResources());
        $(selector)?.addEventListener("change", () => renderResources());
      });

      $("#clear-resource-filters")?.addEventListener("click", () => {
        ["#resource-query", "#filter-batch", "#filter-branch", "#filter-semester", "#filter-category"].forEach((selector) => {
          const field = $(selector);
          if (field) field.value = "";
        });
        renderResources();
      });

      $("#view-bookmarks")?.addEventListener("click", () => {
        renderSavedResources();
        $("#bookmarks")?.scrollIntoView({ behavior: "smooth" });
      });

      $$("[data-scroll-target]").forEach((button) => button.addEventListener("click", () => {
        document.querySelector(`#${button.dataset.scrollTarget}`)?.scrollIntoView({ behavior: "smooth" });
      }));

      const reportDialog = $("#report-dialog");
      $("#open-report")?.addEventListener("click", () => reportDialog?.showModal());
      $("#report-form")?.addEventListener("submit", (event) => {
        if (event.submitter?.value === "cancel") return;
        event.preventDefault();
        if (!$("#report-form").reportValidity()) return;
        reportDialog?.close();
        $("#report-form").reset();
        toast("Demonstration complete: report was not sent to a backend.");
      });

      renderResources();
      renderSavedResources();
      updateSelection();
    });
  });
  lightbox?.querySelector(".lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox?.querySelector(".lightbox-prev")?.addEventListener("click", () => {
    if (!activeGallery.length) return;
    activeIndex = (activeIndex - 1 + activeGallery.length) % activeGallery.length;
    showLightboxImage();
  });
  lightbox?.querySelector(".lightbox-next")?.addEventListener("click", () => {
    if (!activeGallery.length) return;
    activeIndex = (activeIndex + 1) % activeGallery.length;
    showLightboxImage();
  });
  lightbox?.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox?.classList.contains("open")) closeLightbox();
  });
});

document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector("#gallery-grid")) return;

  const cards = [...document.querySelectorAll(".gallery-card")];
  const filters = [...document.querySelectorAll("[data-gallery-filter]")];
  const count = document.querySelector("#gallery-count");
  const viewer = document.querySelector("#gallery-lightbox");
  const viewerImage = document.querySelector("#gallery-lightbox-image");
  const viewerCaption = document.querySelector("#gallery-lightbox-caption");
  let visibleCards = cards;
  let activeIndex = 0;

  const showVisibleCount = () => {
    if (count) count.textContent = `${visibleCards.length} photograph${visibleCards.length === 1 ? "" : "s"}`;
  };

  filters.forEach((filter) => {
    filter.addEventListener("click", () => {
      filters.forEach((item) => item.classList.remove("active"));
      filter.classList.add("active");
      const category = filter.dataset.galleryFilter;
      cards.forEach((card) => card.classList.toggle("hidden", category !== "all" && card.dataset.category !== category));
      visibleCards = cards.filter((card) => !card.classList.contains("hidden"));
      showVisibleCount();
    });
  });

  const showActiveImage = () => {
    if (!visibleCards.length || !viewerImage || !viewerCaption) return;
    const card = visibleCards[activeIndex];
    const image = card.querySelector("img");
    viewerImage.src = image.src;
    viewerImage.alt = image.alt;
    viewerCaption.textContent = card.querySelector(".gallery-open").dataset.caption || "";
  };

  const closeViewer = () => {
    if (!viewer) return;
    viewer.classList.remove("open");
    viewer.setAttribute("aria-hidden", "true");
  };

  cards.forEach((card) => {
    card.querySelector(".gallery-open")?.addEventListener("click", () => {
      if (!viewer) return;
      visibleCards = cards.filter((item) => !item.classList.contains("hidden"));
      activeIndex = Math.max(0, visibleCards.indexOf(card));
      showActiveImage();
      viewer.classList.add("open");
      viewer.setAttribute("aria-hidden", "false");
      viewer.querySelector(".gallery-lightbox-close")?.focus();
    });
  });

  viewer?.querySelector(".gallery-lightbox-close")?.addEventListener("click", closeViewer);
  viewer?.querySelector(".gallery-lightbox-prev")?.addEventListener("click", () => {
    if (!visibleCards.length) return;
    activeIndex = (activeIndex - 1 + visibleCards.length) % visibleCards.length;
    showActiveImage();
  });
  viewer?.querySelector(".gallery-lightbox-next")?.addEventListener("click", () => {
    if (!visibleCards.length) return;
    activeIndex = (activeIndex + 1) % visibleCards.length;
    showActiveImage();
  });
  viewer?.addEventListener("click", (event) => { if (event.target === viewer) closeViewer(); });
  document.addEventListener("keydown", (event) => {
    if (!viewer?.classList.contains("open")) return;
    if (event.key === "Escape") closeViewer();
    if (event.key === "ArrowLeft") viewer.querySelector(".gallery-lightbox-prev")?.click();
    if (event.key === "ArrowRight") viewer.querySelector(".gallery-lightbox-next")?.click();
  });

  showVisibleCount();
});
