const languageButton = document.getElementById("language-button");
const l_1 = document.getElementById("l_1");
const l_2 = document.getElementById("l_2");
const l_3 = document.getElementById("l_3");
const l_4 = document.getElementById("l_4");
const l_5 = document.getElementById("l_5");
const l_6 = document.getElementById("l_6");
const t_9 = document.getElementById("t_9");
const s_1 = document.getElementById("s_1");
const t_1 = document.getElementById("t_1");

let isTurkish = true;

languageButton.addEventListener("click", () => {
  if (isTurkish) {
     l_1.textContent = "Home";
     l_2.textContent = "Articles";
     l_3.textContent = "Communucation";
     l_4.textContent = "Home";
     l_5.textContent = "Articles";
     l_6.textContent = "Communucation";
     t_9.textContent = "2025© halitavsar.com ALL RIGHTS RESERVED.";
     s_1.textContent = "• Beştepe Mahallesi 31.street Çakıroğlu Plaza A Blok No:52 Yenimahalle/Ankara"
     t_1.textContent = "Contact İnformation";
     languageButton.textContent = "TR";
  } else {
     l_1.textContent = "Ana Sayfa";
     l_2.textContent = "Makaleler";
     l_3.textContent = "İletişim";
     l_4.textContent = "Ana Sayfa";
     l_5.textContent = "Makaleler";
     l_6.textContent = "İletişim";
     t_9.textContent = "2025© halitavsar.com TÜM HAKLARI SAKLIDIR.";
     s_1.textContent = "• Beştepe Mahallesi 31.sokak Çakıroğlu Plaza A Blok No:52 Yenimahalle/Ankara";
     t_1.textContent = "İletişim Bilgileri"
     languageButton.textContent = "EN";
  }
  isTurkish = !isTurkish;
});