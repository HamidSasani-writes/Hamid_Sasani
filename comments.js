
/* HAMID SASANI - COMMENTS + REPLIES
   Supabase anonymous comments.
   Collapsible comments section.
   Each comments section follows its own post language.
*/
(() => {
  "use strict";

  const SUPABASE_URL = "https://onibwnsqysuhqqmovjlb.supabase.co";
  const SUPABASE_KEY = "sb_publishable_Lt17UYP4OwVMGnq0K5EBsw_yQ3DEcWy";

  if (!window.supabase?.createClient) {
    console.error("Supabase JS library did not load.");
    return;
  }

  const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

  const style = document.createElement("style");

  style.textContent = `
    .comments-section {
      margin: 38px 0 20px;
      padding-top: 25px;
      border-top: 1px solid var(--line,#292b2f);
      direction: rtl;
      text-align: right;
    }

    .comments-details { direction: inherit; }

    .comments-heading {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding: 13px 0;
      cursor: pointer;
      list-style: none;
      border-bottom: 1px solid var(--line,#292b2f);
      user-select: none;
    }

    .comments-heading::-webkit-details-marker { display: none; }
    .comments-heading::marker { content: ""; }

    .comments-heading-main {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .comments-heading h3 {
      font-size: 17px !important;
      font-weight: 500;
      margin: 0;
      color: var(--text,#e9e7e2);
    }

    .comments-count,
    .comment-meta time {
      font-size: 11px !important;
      color: var(--muted,#85878a);
    }

    .comments-toggle {
      color: var(--accent,#d5ad70);
      font-size: 21px;
      font-weight: 300;
      line-height: 1;
      transition: transform .2s ease;
    }

    .comments-details[open] .comments-toggle {
      transform: rotate(45deg);
    }

    .comments-panel { padding-top: 18px; }

    .comment-item {
      padding: 16px 0;
      border-top: 1px solid var(--line,#292b2f);
    }

    .comment-meta {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    .comment-meta strong {
      font-size: 11px !important;
      color: var(--accent,#d5ad70);
    }

    .comments-section .comment-item > p,
    .comments-section .comment-item > p * {
      font-family: inherit !important;
      font-size: 14px !important;
      line-height: 1.9 !important;
      color: var(--text,#e9e7e2) !important;
    }

    .comments-section .comment-item > p {
      white-space: normal;
      overflow-wrap: anywhere;
      margin: 8px 0;
    }

    .comment-replies {
      margin: 12px 0 0;
      padding-right: 17px;
      border-right: 2px solid var(--line,#292b2f);
    }

    .comments-section[dir="ltr"] .comment-replies {
      padding-right: 0;
      padding-left: 17px;
      border-right: 0;
      border-left: 2px solid var(--line,#292b2f);
    }

    .comment-reply-button {
      border: 0;
      background: none;
      color: var(--accent,#d5ad70);
      font: inherit;
      font-size: 10px !important;
      padding: 4px 0;
      cursor: pointer;
    }

    .comment-reply-form { margin: 10px 0 14px; }

    .comments-form,
    .comment-reply-form {
      display: grid;
      gap: 10px;
    }

    .comments-form { margin-top: 24px; }

    .comments-form h4 {
      font-size: 15px;
      font-weight: 500;
      margin: 0 0 4px;
    }

    .comments-section input,
    .comments-section textarea {
      width: 100%;
      box-sizing: border-box;
      padding: 11px 13px;
      border: 1px solid var(--line,#292b2f);
      background: var(--panel,#111316);
      color: var(--text,#e9e7e2);
      font: 13px inherit;
      font-family: inherit;
      direction: inherit;
      text-align: start;
      border-radius: 2px;
    }

    .comments-section textarea {
      resize: vertical;
      line-height: 1.9;
    }

    .comments-section button[type=submit] {
      justify-self: start;
      border: 1px solid var(--accent,#d5ad70);
      background: transparent;
      color: var(--accent,#d5ad70);
      padding: 8px 16px;
      font: inherit;
      font-size: 12px;
      cursor: pointer;
    }

    .comments-section button:disabled {
      opacity: .5;
      cursor: wait;
    }

    .comments-form-footer {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    .comments-message {
      font-size: 11px;
      color: var(--muted,#85878a);
    }

    .comments-error {
      font-size: 12px;
      color: #d88b83;
    }

    .comments-empty,
    .comments-loading {
      font-size: 12px;
      color: var(--muted,#85878a);
    }
  `;

  document.head.appendChild(style);

  const esc = value =>
    String(value ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[c]);

  function createComments(container, postSlug, postLanguage) {
    if (container.querySelector(".comments-section")) return;

    // Language is determined by the individual post, not the whole website.
    const english = String(postLanguage || "fa")
      .toLowerCase()
      .startsWith("en");

    const t = (fa, en) => english ? en : fa;

    const date = value => {
      try {
        return new Date(value).toLocaleDateString(
          english ? "en-US" : "fa-IR",
          {
            year: "numeric",
            month: "long",
            day: "numeric"
          }
        );
      } catch (_) {
        return "";
      }
    };

    const section = document.createElement("section");
    section.className = "comments-section";
    section.dir = english ? "ltr" : "rtl";
    section.style.textAlign = english ? "left" : "right";

    section.innerHTML = `
      <details class="comments-details">
        <summary class="comments-heading">
          <span class="comments-heading-main">
            <h3 class="comments-title"></h3>
            <span class="comments-count">...</span>
          </span>
          <span class="comments-toggle" aria-hidden="true">+</span>
        </summary>

        <div class="comments-panel">
          <div class="comments-list">
            <p class="comments-loading"></p>
          </div>

          <form class="comments-form">
            <h4 class="comments-form-title"></h4>
            <input
              class="comment-name"
              type="text"
              maxlength="50"
              required
              autocomplete="name"
            >
            <textarea
              class="comment-content"
              maxlength="2000"
              rows="4"
              required
            ></textarea>
            <div class="comments-form-footer">
              <span class="comments-message" aria-live="polite"></span>
              <button type="submit"></button>
            </div>
          </form>
        </div>
      </details>
    `;

    container.appendChild(section);

    const list = section.querySelector(".comments-list");
    const count = section.querySelector(".comments-count");
    const rootForm = section.querySelector(".comments-form");

    let latestRows = [];

    function renderRows(rows) {
      const byParent = new Map();

      rows.forEach(row => {
        const key = row.parent_id == null
          ? "root"
          : String(row.parent_id);

        if (!byParent.has(key)) {
          byParent.set(key, []);
        }

        byParent.get(key).push(row);
      });

      function renderChildren(parentKey) {
        return (byParent.get(parentKey) || []).map(row => {
          const id = String(row.id);
          const commentText = row.content || row.body || "";
          const replies = renderChildren(id);

          return `
            <article class="comment-item" data-comment-id="${esc(id)}">
              <div class="comment-meta">
                <strong>${esc(row.author_name)}</strong>
                <time>${esc(date(row.created_at))}</time>
              </div>

              <p>${esc(commentText).replace(/\r?\n/g, "<br>")}</p>

              <button
                type="button"
                class="comment-reply-button"
                data-reply-to="${esc(id)}"
              >${esc(t("پاسخ دادن", "Reply"))}</button>

              <div class="comment-reply-slot"></div>

              ${replies
                ? `<div class="comment-replies">${replies}</div>`
                : ""}
            </article>
          `;
        }).join("");
      }

      return renderChildren("root");
    }

    function updateLanguage() {
      section.dir = english ? "ltr" : "rtl";
      section.style.textAlign = english ? "left" : "right";

      section.querySelector(".comments-title").textContent =
        t("دیدگاه‌ها", "Comments");

      section.querySelector(".comments-form-title").textContent =
        t("دیدگاه خود را بنویسید", "Leave a comment");

      section.querySelector(".comment-name").placeholder =
        t("نام شما", "Your name");

      section.querySelector(".comment-content").placeholder =
        t("متن دیدگاه...", "Write your comment...");

      rootForm.querySelector('button[type="submit"]').textContent =
        t("ارسال دیدگاه", "Post comment");

      if (latestRows.length) {
        count.textContent = english
          ? `${latestRows.length} ${latestRows.length === 1 ? "comment" : "comments"}`
          : `${latestRows.length} دیدگاه`;

        list.innerHTML = renderRows(latestRows);

      } else if (list.querySelector(".comments-loading")) {
        list.querySelector(".comments-loading").textContent =
          t("در حال دریافت دیدگاه‌ها...", "Loading comments...");

      } else {
        count.textContent = english ? "0 comments" : "۰ دیدگاه";

        list.innerHTML = `<p class="comments-empty">${esc(
          t(
            "هنوز دیدگاهی ثبت نشده است. اولین نفر باشید.",
            "No comments yet. Be the first to comment."
          )
        )}</p>`;
      }
    }

    async function loadComments() {
      const { data, error } = await db
        .from("comments")
        .select("id, post_slug, parent_id, author_name, content, body, created_at")
        .eq("post_slug", postSlug)
        .order("created_at", { ascending: true });

      if (error) {
        console.error("Loading comments failed:", error);

        list.innerHTML =
          '<p class="comments-error">' +
          esc(t(
            "دریافت دیدگاه‌ها ناموفق بود: ",
            "Could not load comments: "
          )) +
          esc(error.message) +
          "</p>";

        return;
      }

      latestRows = data || [];
      updateLanguage();
    }

    async function submitForm(form, parentId = null) {
      const name = form.querySelector(
        'input[name="author_name"], .comment-name'
      );

      const text = form.querySelector(
        'textarea[name="content"], .comment-content'
      );

      const msg = form.querySelector(".comments-message");
      const btn = form.querySelector('button[type="submit"]');

      if (!name || !text || !msg || !btn) {
        console.error("Comment form is missing a required element.");

        if (msg) {
          msg.textContent = t(
            "فرم دیدگاه به‌درستی بارگذاری نشده است.",
            "The comment form did not load correctly."
          );
        }

        return;
      }

      const author = name.value.trim();
      const content = text.value.trim();

      if (!author || !content) {
        msg.textContent = t(
          "نام و متن دیدگاه را وارد کنید.",
          "Please enter your name and comment."
        );
        return;
      }

      if (author.length > 50 || content.length > 2000) {
        msg.textContent = t(
          "طول نام یا متن بیش از حد مجاز است.",
          "The name or comment is longer than allowed."
        );
        return;
      }

      btn.disabled = true;
      btn.textContent = t("در حال ارسال...", "Submitting...");
      msg.textContent = "";

      const submitLabel = parentId === null
        ? t("ارسال دیدگاه", "Post comment")
        : t("ارسال پاسخ", "Post reply");

      try {
        const payload = {
          post_slug: postSlug,
          author_name: author,
          content: content,
          body: content,
          parent_id: parentId
        };

        const { error } = await db
          .from("comments")
          .insert([payload]);

        if (error) {
          console.error("Submitting comment failed:", error);

          msg.textContent = t("خطا: ", "Error: ") + error.message;

          btn.disabled = false;
          btn.textContent = submitLabel;
          return;
        }

        text.value = "";

        msg.textContent = t(
          "با موفقیت ثبت شد.",
          "Your comment was posted."
        );

        await loadComments();

        btn.disabled = false;
        btn.textContent = submitLabel;

      } catch (error) {
        console.error("Unexpected comment submission error:", error);

        msg.textContent = t(
          "خطای غیرمنتظره: ",
          "Unexpected error: "
        ) + (
          error?.message ||
          t("لطفاً دوباره تلاش کنید.", "Please try again.")
        );

        btn.disabled = false;
        btn.textContent = submitLabel;
      }
    }

    rootForm.addEventListener("submit", e => {
      e.preventDefault();
      submitForm(rootForm, null);
    });

    list.addEventListener("click", e => {
      const replyBtn = e.target.closest("[data-reply-to]");
      if (!replyBtn) return;

      const item = replyBtn.closest(".comment-item");
      const slot = item.querySelector(".comment-reply-slot");

      if (slot.querySelector("form")) {
        slot.innerHTML = "";
        return;
      }

      slot.innerHTML = `
        <form class="comment-reply-form">
          <input
            name="author_name"
            type="text"
            maxlength="50"
            placeholder="${esc(t("نام شما", "Your name"))}"
            required
          >

          <textarea
            name="content"
            maxlength="2000"
            rows="3"
            placeholder="${esc(t("متن پاسخ...", "Write your reply..."))}"
            required
          ></textarea>

          <div class="comments-form-footer">
            <span class="comments-message" aria-live="polite"></span>
            <button type="submit">${esc(t("ارسال پاسخ", "Post reply"))}</button>
          </div>
        </form>
      `;

      slot.querySelector("form").addEventListener("submit", e => {
        e.preventDefault();
        submitForm(e.currentTarget, replyBtn.dataset.replyTo);
      });
    });

    updateLanguage();
    loadComments();

    db.channel("comments-" + postSlug)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "comments",
          filter: "post_slug=eq." + postSlug
        },
        loadComments
      )
      .subscribe();
  }

  // Comments under posts in the writing section.
  document.querySelectorAll(".post-card[data-post-slug]").forEach(card => {
    const content = card.querySelector(".inline-post-content");

    if (content) {
      createComments(
        content,
        card.dataset.postSlug,
        card.dataset.postLang || "fa"
      );
    }
  });

  // Comments on individual article pages.
  const article = document.querySelector(
    ".article-main[data-post-slug]"
  );

  if (article) {
    const content = article.querySelector(".article-content");

    if (content) {
      const articleLanguage =
        article.dataset.postLang ||
        article.getAttribute("lang") ||
        article.closest("[lang]")?.getAttribute("lang") ||
        document.documentElement.lang ||
        "fa";

      createComments(
        content,
        article.dataset.postSlug,
        articleLanguage
      );
    }
  }
})();
