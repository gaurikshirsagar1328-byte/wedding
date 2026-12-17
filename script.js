const openBtn = document.getElementById("openBtn");
const openingReveal = document.getElementById("openingReveal");
const invitationScroll = document.querySelector(".invitation-scroll");
const detailsSection = document.getElementById("invitation");
const detailsRoll = document.getElementById("detailsRoll");
const storyCard = document.querySelector("[data-reveal]");
const whatsappOpen = document.getElementById("whatsappOpen");
const whatsappDialog = document.getElementById("whatsappDialog");
const whatsappClose = document.getElementById("whatsappClose");

openBtn.addEventListener("click", function () {
  invitationScroll.classList.add("is-open");
  openingReveal.classList.add("is-open");
  openingReveal.setAttribute("aria-hidden", "false");
  openBtn.setAttribute("aria-expanded", "true");
});

whatsappOpen.addEventListener("click", function () {
  whatsappDialog.showModal();
  whatsappOpen.setAttribute("aria-expanded", "true");
});

function closeWhatsAppDialog() {
  if (whatsappDialog.open) {
    whatsappDialog.close();
  }

  whatsappOpen.setAttribute("aria-expanded", "false");
}

whatsappClose.addEventListener("click", closeWhatsAppDialog);

whatsappDialog.addEventListener("close", function () {
  whatsappOpen.setAttribute("aria-expanded", "false");
});

whatsappDialog.addEventListener("cancel", function (event) {
  event.preventDefault();
  closeWhatsAppDialog();
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeWhatsAppDialog();
  }
});

function revealDetails() {
  detailsRoll.classList.add("is-open");
}

function revealStory() {
  storyCard.classList.add("is-visible");
}

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) {
        return;
      }

      if (entry.target === detailsSection) {
        revealDetails();
      } else if (entry.target === storyCard) {
        revealStory();
      }

      observer.unobserve(entry.target);
    });
  }, { threshold: 0.25 });

  revealObserver.observe(detailsSection);
  revealObserver.observe(storyCard);
} else {
  revealDetails();
  revealStory();
}

const weddingDate = new Date("2027-02-28T17:00:00+05:30").getTime();
const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

function updateCountdown() {
  const difference = weddingDate - Date.now();

  if (difference <= 0) {
    daysElement.textContent = "00";
    hoursElement.textContent = "00";
    minutesElement.textContent = "00";
    secondsElement.textContent = "00";
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  daysElement.textContent = String(days).padStart(2, "0");
  hoursElement.textContent = String(hours).padStart(2, "0");
  minutesElement.textContent = String(minutes).padStart(2, "0");
  secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
