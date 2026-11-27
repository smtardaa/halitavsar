const languageButton = document.getElementById("language-button");
const l_1 = document.getElementById("l_1");
const l_2 = document.getElementById("l_2");
const l_3 = document.getElementById("l_3");
const l_4 = document.getElementById("l_4");
const l_5 = document.getElementById("l_5");
const l_6 = document.getElementById("l_6");
const t_1 = document.getElementById("t_1");
const t_2 = document.getElementById("t_2");
const t_3 = document.getElementById("t_3");
const t_4 = document.getElementById("t_4");
const t_5 = document.getElementById("t_5");
const t_6 = document.getElementById("t_6");
const t_7 = document.getElementById("t_7");
const t_8 = document.getElementById("t_8");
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
     t_1.textContent = "Mehmet Halit Avşar has expertise in interdisciplinary fields, especially international arbitration, energy law and international tax crimes.";
     t_2.textContent = "He is also interested in foreign investments, using his legal education and experience in commercial fields.";
     t_3.textContent = "He continues his studies in the fields of Commercial Law, Intellectual Property Law, Energy Law, Tax Law, IT Law and Banking Law. In this context, it works with clients operating in different sectors such as industry and production, food, software, information technologies and telecommunications, banking and sports federations, and provides litigation and consultancy services.";
     t_4.textContent = "He currently develops strategies within the framework of legal process management and legal regulations in disputes with clients from both the private sector and public institutions and organizations in the above-mentioned areas.";
     t_5.textContent = "Languages";
     t_6.textContent = "English German Russian";
     t_7.textContent = "School";
     t_8.textContent = "TOBB ETÜ LAW FACULTY";
     t_9.textContent = "2025© halitavsar.com ALL RIGHTS RESERVED.";
     languageButton.textContent = "TR";
  } else {
     l_1.textContent = "Ana Sayfa";
     l_2.textContent = "Makaleler";
     l_3.textContent = "İletişim";
     l_4.textContent = "Ana Sayfa";
     l_5.textContent = "Makaleler";
     l_6.textContent = "İletişim";
     t_1.textContent = "Mehmet Halit Avşar'ın uluslararası tahkim, enerji hukuku ve uluslararası vergi suçları başta olmak üzere disiplinlerarası alanlarda uzmanlığı bulunmaktadır.";
     t_2.textContent = "Hukuk eğitimi ve tecrübesini ticari alanlarda da kullanarak yurt dışı yatırımlarla da ilgilenmektedir.";
     t_3.textContent = "Ticaret Hukuku, Fikri Mülkiyet Hukuku, Enerji Hukuku, Vergi Hukuku, Bilişim Hukuku ve Bankacılık Hukuku alanlarında çalışmalarına devam etmektedir. Bu kapsamda sanayi ve üretim, gıda, yazılım, bilgi teknolojileri ve telekomünikasyon, bankacılık ve spor federasyonları gibi farklı sektörlerde faaliyet gösteren müvekkillerle çalışmakta, dava ve danışmanlık hizmetleri vermektedir.";
     t_4.textContent = "Halen yukarıda belirtilen alanlarda hem özel sektörden hem de kamu kurum ve kuruluşlarından müvekkillerle yaşanan uyuşmazlıklarda hukuki süreç yönetimi ve hukuki düzenlemeler çerçevesinde stratejiler geliştirmektedir.";
     t_5.textContent = "Diller";
     t_6.textContent = "İngilizce Almanca Rusca";
     t_7.textContent = "Okul";
     t_8.textContent = "TOBB ETÜ HUKUK FAKÜLTESİ";
     t_9.textContent = "2025© halitavsar.com TÜM HAKLARI SAKLIDIR.";
    languageButton.textContent = "EN";
  }
  isTurkish = !isTurkish;
});