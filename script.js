const text = [
  "Halo sayangku, Yaffa...",
  "Seharusnya ini jadi hadiah ulang tahun kamu.",
  "Tapi aku rasa aku bakal cari hadiah lain buat kamu",
  "",
  "Maaf sebelumnya, pacaran sama aku banyak bikin kamu diem,",
  "Banyak bikin kamu ngerasa takut buat ngelangkah,",
  "Aku minta maaf, karena gabisa bikin kamu bisa jalan dengan bebas",
  "Mulai sekarang, kamu boleh kok ngapain aja, ngomong apa aja,",
  "dan interaksi gimanapun sama siapa aja.",
  "",
  "sifatku yang sedikit ketus dan sedikit tempramen ini susah dirubah",
  "dan aku gabisa kalo cuma aku doang, gabisa kalo engga 50/50.",
  "bilang sama aku kalo kamu cape, kalo kamu mau nyerah di tengah jalan.",
  "aku bakal selalu bilang apa yang aku rasain,",
  "aku ga akan pernah mendem sesuatu, karena aku ga bisa",
  "cuma aku ga mau kalo nantinya aku tiba tiba, habis bensin di tengah jalan.",
  "aku sadar bukan cuma aku yang punya perasaan, maaf yaa",
  "good night sayang.",
];

let lineIndex = 0;
let charIndex = 0;
const typingDiv = document.getElementById("typing");

function typeNextChar() {
  if (lineIndex < text.length) {
    if (charIndex < text[lineIndex].length) {
      typingDiv.innerHTML += text[lineIndex].charAt(charIndex);
      charIndex++;
      setTimeout(typeNextChar, 45);
    } else {
      typingDiv.innerHTML += "<br>";
      lineIndex++;
      charIndex = 0;
      setTimeout(typeNextChar, 400);
    }
  } else {
    observeSections(); // Reveal after typing
  }
}

window.addEventListener("load", typeNextChar);

// Reveal Sections
function observeSections() {
  const sections = document.querySelectorAll('.fade-section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(section => {
    observer.observe(section);
  });
}

function openPopup(src) {
  const popup = document.getElementById("popup");
  const popupImg = document.getElementById("popup-img");
  popupImg.src = src;
  popup.style.display = "flex";
}

function closePopup(event) {
  if (event.target.id === "popup") {
    document.getElementById("popup").style.display = "none";
  }
}
