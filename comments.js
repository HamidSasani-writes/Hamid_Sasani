
/* =========================================
   HAMID SASANI - COMMENTS SYSTEM
   Supabase Anonymous Comments
   ========================================= */

(() => {
  "use strict";

  const SUPABASE_URL = "https://onibwnsqysuhqqmovjlb.supabase.co";

  const SUPABASE_KEY =
    "sb_publishable_Lt17UYP4OwVMGnq0K5EBsw_yQ3DEcWy";

  const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );

  // Prevent HTML injection in comments
  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  // Persian date
  function formatDate(value) {
    return new Date(value).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }

  // Create comments section
  function createComments(container, postSlug) {

    const section = document.createElement("section");
    section.className = "comments-section";
    section.dir = "rtl";

    section.innerHTML = `
      <div class="comments-heading">
        <h3>دیدگاه‌ها</h3>
        <span class="comments-count">...</span>
      </div>

      <div class="comments-list">
        <p class="comments-loading">در حال دریافت دیدگاه‌ها...</p>
      </div>

      <form class="comments-form">
        <h4>دیدگاه خود را بنویسید</h4>

        <input
          class="comment-name"
          type="text"
          name="author_name"
          placeholder="نام شما"
          maxlength="50"
          required
          autocomplete="name"
        >

        <textarea
          class="comment-content"
          name="content"
          placeholder="متن دیدگاه..."
          maxlength="2000"
          rows="4"
          required
        ></textarea>

        <div class="comments-form-footer">
          <span class="comments-message"></span>
          <button type="submit">ارسال دیدگاه</button>
        </div>
      </form>
    `;

    container.appendChild(section);

    const list = section.querySelector(".comments-list");
    const count = section.querySelector(".comments-count");
    const form = section.querySelector(".comments-form");
    const nameInput = section.querySelector(".comment-name");
    const contentInput = section.querySelector(".comment-content");
    const message = section.querySelector(".comments-message");
    const submitButton = form.querySelector("button");

    // Load comments
    async function loadComments() {

      const { data, error } = await db
        .from("comments")
        .select("id, author_name, content, created_at")
        .eq("post_slug", postSlug)
        .order("created_at", { ascending: true });

      if (error) {
        list.innerHTML =
          '<p class="comments-error">دریافت دیدگاه‌ها با مشکل مواجه شد.</p>';
        return;
      }

      count.textContent = `${data.length} دیدگاه`;

      if (!data.length) {
        list.innerHTML =
          '<p class="comments-empty">هنوز دیدگاهی ثبت نشده است. اولین نفر باشید.</p>';
        return;
      }

      list.innerHTML = data.map(comment => `
        <article class="comment-item">
          <div class="comment-meta">
            <strong>${escapeHTML(comment.author_name)}</strong>
            <time>${escapeHTML(formatDate(comment.created_at))}</time>
          </div>
          <p>${escapeHTML(comment.content).replace(/\n/g, "<br>")}</p>
        </article>
      `).join("");
    }

    // Submit a comment
    form.addEventListener("submit", async event => {
      event.preventDefault();

      const authorName = nameInput.value.trim();
      const content = contentInput.value.trim();

      if (!authorName || !content) {
        message.textContent = "نام و متن دیدگاه را وارد کنید.";
        return;
      }

      if (authorName.length > 50 || content.length > 2000) {
        message.textContent = "طول متن یا نام بیش از حد مجاز است.";
        return;
      }

      submitButton.disabled = true;
      submitButton.textContent = "در حال ارسال...";
      message.textContent = "";

      const { error } = await db
        .from("comments")
        .insert([{
          post_slug: postSlug,
          author_name: authorName,
          content: content
        }]);

      if (error) {
        message.textContent = "ارسال دیدگاه ناموفق بود. دوباره تلاش کنید.";
        submitButton.disabled = false;
        submitButton.textContent = "ارسال دیدگاه";
        return;
      }

      contentInput.value = "";
      message.textContent = "دیدگاه شما با موفقیت ثبت شد.";

      await loadComments();

      submitButton.disabled = false;
      submitButton.textContent = "ارسال دیدگاه";
    });

    // Initial load
    loadComments();

    // Live updates from other visitors
    db.channel("comments-" + postSlug)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "comments",
          filter: "post_slug=eq." + postSlug
        },
        () => loadComments()
      )
      .subscribe();
  }

  // Homepage: comments under each expanded post
  document.querySelectorAll(".post-card[data-post-slug]")
    .forEach(card => {
      const content = card.querySelector(".inline-post-content");

      if (content) {
        const slug = card.dataset.postSlug;
        createComments(content, slug);
      }
    });

  // Individual article page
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

