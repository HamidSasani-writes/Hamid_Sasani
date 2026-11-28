const langSwitch = document.getElementById("langSwitch");
let currentLang = "fa";
function setLanguage(lang){
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  document.body.classList.toggle("en", lang === "en");
  document.querySelectorAll("[data-fa][data-en]").forEach(el => {
    el.innerHTML = el.dataset[lang];
  });
  langSwitch.textContent = lang === "fa" ? "EN" : "FA";
  document.title = lang === "fa" ? "حمید — نوشته‌ها و تأملات" : "Hamid — Writing & Reflections";
}
langSwitch.addEventListener("click", () => setLanguage(currentLang === "fa" ? "en" : "fa"));
document.getElementById("year").textContent = new Date().getFullYear();

/*
  افزودن نوشته:
  بعداً می‌توانیم این بخش را به آرشیو واقعی مقاله‌ها تبدیل کنیم.
  برای هر مطلب یک عنوان، تاریخ، خلاصه و صفحه مستقل خواهیم ساخت.

  Add your photographs:
  Put image files in the assets folder and replace the placeholder blocks
  in index.html with <img src="assets/your-photo.jpg" alt="...">.
*/
