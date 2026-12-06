
/* HAMID SASANI - COMMENTS + REPLIES
   Supabase anonymous comments.
   Collapsible comments section.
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

    .comments-details {
      direction: rtl;
    }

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

    .comments-heading::-webkit-details-marker {
      display: none;
    }

    .comments-heading::marker {
      content: "";
    }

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

    .comments-panel {
      padding-top: 18px;
    }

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
      font-family: "Noto Naskh Arabic", serif !important;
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
      margin: 12px 0 0 0;
      padding-right: 17px;
      border-right: 2px solid var(--line,#292b2f);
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

    .comment-reply-form {
      margin: 10px 0 14px;
    }

    .comments-form,
    .comment-reply-form {
      display: grid;
      gap: 10px;
    }

    .comments-form {
      margin-top: 24px;
    }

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
      direction: rtl;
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

  const date = value => {
    try {
      return new Date(value).toLocaleDateString("fa-IR", {
        year: "numeric",
        month: "long",
        day: "numeric"
      });
    } catch (_) {
      return "";
    }
  };

  function createComments(container, postSlug) {

    if (container.querySelector(".comments-section")) return;

    const section = document.createElement("section");
    section.className = "comments-section";
    section.dir = "rtl";

    section.innerHTML = `
      <details class="comments-details">

        <summary class="comments-heading">
          <span class="comments-heading-main">
            <h3>دیدگاه‌ها</h3>
            <span class="comments-count">...</span>
          </span>

          <span class="comments-toggle" aria-hidden="true">+</span>
        </summary>

        <div class="comments-panel">

          <div class="comments-list">
            <p class="comments-loading">در حال دریافت دیدگاه‌ها...</p>
          </div>

          <form class="comments-form">
            <h4>دیدگاه خود را بنویسید</h4>

            <input
              class="comment-name"
              type="text"
              maxlength="50"
              placeholder="نام شما"
              required
              autocomplete="name"
            >

            <textarea
              class="comment-content"
              maxlength="2000"
              rows="4"
              placeholder="متن دیدگاه..."
              required
            ></textarea>

            <div class="comments-form-footer">
              <span class="comments-message" aria-live="polite"></span>
              <button type="submit">ارسال دیدگاه</button>
            </div>
          </form>

        </div>
      </details>
    `;

    container.appendChild(section);

    const list = section.querySelector(".comments-list");
    const count = section.querySelector(".comments-count");
    const rootForm = section.querySelector(".comments-form");

    async function loadComments() {

      const { data, error } = await db
        .from("comments")
        .select("id, post_slug, parent_id, author_name, content, body, created_at")
        .eq("post_slug", postSlug)
        .order("created_at", { ascending: true });

      if (error) {
        console.error("Loading comments failed:", error);

        list.innerHTML =
          '<p class="comments-error">دریافت دیدگاه‌ها ناموفق بود: ' +
          esc(error.message) +
          '</p>';

        return;
      }

      count.textContent = `${data.length} دیدگاه`;

      if (!data.length) {
        list.innerHTML =
          '<p class="comments-empty">هنوز دیدگاهی ثبت نشده است. اولین نفر باشید.</p>';
        return;
      }

      const byParent = new Map();

      data.forEach(row => {
        const key = row.parent_id == null ? "root" : String(row.parent_id);

        if (!byParent.has(key)) {
          byParent.set(key, []);
        }

        byParent.get(key).push(row);
      });

      function renderRows(parentKey) {

        return (byParent.get(parentKey) || []).map(row => {

          const id = String(row.id);
          const commentText = row.content || row.body || "";
          const replies = renderRows(id);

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
              >پاسخ دادن</button>

              <div class="comment-reply-slot"></div>

              ${replies ? `<div class="comment-replies">${replies}</div>` : ""}

            </article>
          `;

        }).join("");
      }

      list.innerHTML = renderRows("root");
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
          msg.textContent = "فرم دیدگاه به‌درستی بارگذاری نشده است.";
        }

        return;
      }

      const author = name.value.trim();
      const content = text.value.trim();

      if (!author || !content) {
        msg.textContent = "نام و متن دیدگاه را وارد کنید.";
        return;
      }

      if (author.length > 50 || content.length > 2000) {
        msg.textContent = "طول نام یا متن بیش از حد مجاز است.";
        return;
      }

      btn.disabled = true;
      btn.textContent = "در حال ارسال...";
      msg.textContent = "";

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

          msg.textContent = "خطا: " + error.message;

          btn.disabled = false;
          btn.textContent =
            parentId === null ? "ارسال دیدگاه" : "ارسال پاسخ";

          return;
        }

        text.value = "";
        msg.textContent = "با موفقیت ثبت شد.";

        await loadComments();

        btn.disabled = false;
        btn.textContent =
          parentId === null ? "ارسال دیدگاه" : "ارسال پاسخ";

      } catch (error) {

        console.error("Unexpected comment submission error:", error);

        msg.textContent =
          "خطای غیرمنتظره: " +
          (error?.message || "لطفاً دوباره تلاش کنید.");

        btn.disabled = false;
        btn.textContent =
          parentId === null ? "ارسال دیدگاه" : "ارسال پاسخ";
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
            placeholder="نام شما"
            required
          >

          <textarea
            name="content"
            maxlength="2000"
            rows="3"
            placeholder="متن پاسخ..."
            required
          ></textarea>

          <div class="comments-form-footer">
            <span class="comments-message" aria-live="polite"></span>
            <button type="submit">ارسال پاسخ</button>
          </div>

        </form>
      `;

      slot.querySelector("form").addEventListener("submit", e => {
        e.preventDefault();

        submitForm(
          e.currentTarget,
          replyBtn.dataset.replyTo
        );
      });

    });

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

  document.querySelectorAll(".post-card[data-post-slug]").forEach(card => {

    const content = card.querySelector(".inline-post-content");

    if (content) {
      createComments(content, card.dataset.postSlug);
    }

  });

  const article = document.querySelector(
    ".article-main[data-post-slug]"
  );

  if (article) {

    const content = article.querySelector(".article-content");

    if (content) {
      createComments(content, article.dataset.postSlug);
    }

  }

})();
