
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}


const fakeTermsButton = document.querySelector("#fake-terms");
if (fakeTermsButton) {
  fakeTermsButton.addEventListener("click", () => {
    alert("Článek 1: Podmínky nikdo nečte. Článek 2: Všechno je jen školní ukázka dark patterns.");
  });
}


const settingsBtn = document.querySelector("#settings-cookies");
const closeSettingsBtn = document.querySelector("#close-settings");
const settingsPanel = document.querySelector("#settings-panel");
const rejectCookiesBtn = document.querySelector("#reject-cookies");
const saveCookiesBtn = document.querySelector("#save-cookies");
const acceptCookiesBtn = document.querySelector("#accept-cookies");
const optionalCheckboxes = document.querySelectorAll(".optional-cookie");
const cookieResult = document.querySelector("#cookie-result");

if (settingsBtn && settingsPanel) {
  settingsBtn.addEventListener("click", () => {
    settingsPanel.hidden = false;
  });
}

if (closeSettingsBtn && settingsPanel) {
  closeSettingsBtn.addEventListener("click", () => {
    settingsPanel.hidden = true;
  });
}

if (acceptCookiesBtn && cookieResult) {
  acceptCookiesBtn.addEventListener("click", () => {
    optionalCheckboxes.forEach((box) => {
      box.checked = true;
    });
    cookieResult.textContent = "Přijal jsi vše (včetně sledování). V běžném webu to šlo jedním klikem.";
  });
}

if (rejectCookiesBtn && cookieResult) {
  rejectCookiesBtn.addEventListener("click", () => {
    optionalCheckboxes.forEach((box) => {
      box.checked = false;
    });
    cookieResult.textContent = "Volitelné cookies odmítnuty. Musel sis je ale najít v nastavení.";
  });
}

if (saveCookiesBtn && cookieResult) {
  saveCookiesBtn.addEventListener("click", () => {
    const enabledCount = Array.from(optionalCheckboxes).filter((box) => box.checked).length;
    cookieResult.textContent = `Uloženo: aktivních volitelných kategorií je ${enabledCount}.`;
  });
}


const countdownEl = document.querySelector("#countdown");
if (countdownEl) {
  let totalSeconds = 120;

  setInterval(() => {
    totalSeconds = totalSeconds > 0 ? totalSeconds - 1 : 120;
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    countdownEl.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }, 1000);
}

const buyButton = document.querySelector("#buy-button");
const declineButton = document.querySelector("#decline-button");
const offerResult = document.querySelector("#offer-result");

if (buyButton && offerResult) {
  buyButton.addEventListener("click", () => {
    offerResult.textContent = "Nic se nekoupilo – odpočet a „poslední 2 kusy“ měly jen zrychlit tvé rozhodnutí.";
  });
}

if (declineButton && offerResult) {
  declineButton.addEventListener("click", () => {
    offerResult.textContent = "Odmítnuto. Tlačítko použilo confirmshaming, aby tě zkusilo nalomit.";
  });
}
