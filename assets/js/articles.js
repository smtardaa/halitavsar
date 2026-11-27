const languageButton = document.getElementById("language-button");
const l_1 = document.getElementById("l_1");
const l_2 = document.getElementById("l_2");
const l_3 = document.getElementById("l_3");
const l_4 = document.getElementById("l_4");
const l_5 = document.getElementById("l_5");
const l_6 = document.getElementById("l_6");
const l_7 = document.getElementById("l_7");
const l_8 = document.getElementById("l_8");
const t_9 = document.getElementById("t_9");

let isTurkish = true;

languageButton.addEventListener("click", () => {
     if (isTurkish) {
          l_1.textContent = "Home";
          l_2.textContent = "Articles";
          l_3.textContent = "Communucation";
          l_4.textContent = "Home";
          l_5.textContent = "Articles";
          l_6.textContent = "Communucation";
          l_7.textContent = "Articles";
          l_8.textContent = "- Loss of value";
          t_9.textContent = "2025© halitavsar.com ALL RIGHTS RESERVED.";
          languageButton.textContent = "TR";
     } else {
          l_1.textContent = "Ana Sayfa";
          l_2.textContent = "Makaleler";
          l_3.textContent = "İletişim";
          l_4.textContent = "Ana Sayfa";
          l_5.textContent = "Makaleler";
          l_6.textContent = "İletişim";
          l_7.textContent = "Makaleler";
          l_8.textContent = "- Değer kaybı";
          t_9.textContent = "2025© halitavsar.com TÜM HAKLARI SAKLIDIR.";
          languageButton.textContent = "EN";
     }
     isTurkish = !isTurkish;
});