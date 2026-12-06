/* =================================
   BIRTHDAY SETTINGS
================================= */

// Tanggal lahir dipakai buat password surat (format: YYYY-MM-DD -> DDMMYYYY)
const BIRTH_DATE = "2001-12-07";

// Umur yang ditampilkan dikunci ke 25
const DISPLAY_AGE = 25;


/* =================================
   NOTIF PEMBUKA (HILANG SEKALI KLIK)
================================= */

function openGiftNotif() {
  const notif = document.getElementById("gift-notif");
  if (notif) {
    notif.remove();
  }
  createConfetti();
}


/* =================================
   AGE DISPLAY
================================= */

document.getElementById("age").textContent = DISPLAY_AGE;


/* =================================
   BUCKET LIST PROGRESS
================================= */

const checkboxes = document.querySelectorAll(".check-item input");

function updateProgress() {
  const total = checkboxes.length;
  const completed = document.querySelectorAll(".check-item input:checked").length;
  const percentage = total > 0 ? (completed / total) * 100 : 0;

  document.getElementById("progress-fill").style.width = percentage + "%";
  document.getElementById("progress-text").textContent =
    completed + "/" + total + " completed";
}

checkboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", updateProgress);
});

updateProgress();


/* =================================
   OPEN ENVELOPE
================================= */

function openEnvelope() {
  document.getElementById("envelope-area").style.display = "none";
  document.getElementById("password-box").style.display = "block";
  document.getElementById("password-input").focus();
}


/* =================================
   LETTER PASSWORD
================================= */

function checkPassword() {
  const input = document.getElementById("password-input");
  const message = document.getElementById("password-message");
  const birthDate = new Date(BIRTH_DATE + "T00:00:00");

  if (isNaN(birthDate.getTime())) {
    message.textContent = "Please set the birthday date first!";
    return;
  }

  const day = String(birthDate.getDate()).padStart(2, "0");
  const month = String(birthDate.getMonth() + 1).padStart(2, "0");
  const year = birthDate.getFullYear();

  const correctPassword = day + month + year;

  if (input.value.trim() === correctPassword) {
    message.textContent = "YAY! YOU UNLOCKED IT ♡";

    document.getElementById("password-box").style.display = "none";
    document.getElementById("letter-content").style.display = "block";

    createConfetti();

    setTimeout(() => {
      document.getElementById("letter-content").scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }, 300);
  } else {
    message.textContent = "Oops! Wrong password, try again ♡";
    input.value = "";
    input.focus();
  }
}

document.getElementById("password-input").addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    checkPassword();
  }
});


/* =================================
   CONFETTI
================================= */

function createConfetti() {
  const colors = [
    "#4B5320",
    "#35412A",
    "#795238",
    "#A17B59",
    "#D6C3A5",
    "#F1E8D5"
  ];

  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement("div");
    const duration = (Math.random() * 1.5 + 2.5).toFixed(2) + "s";
    const delay = (Math.random() * 1.5).toFixed(2) + "s";

    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.width = Math.random() * 8 + 6 + "px";
    confetti.style.height = Math.random() * 12 + 6 + "px";
    confetti.style.animationDuration = duration;
    confetti.style.animationDelay = delay;

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 5000);
  }
}