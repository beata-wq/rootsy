const data = {
  Budownictwo: {
    offer: ["gres hurtowo", "chemia budowlana", "usługi wykończeniowe", "transport materiałów"],
    need: ["firmy wykończeniowe", "hurtownie", "projekty inwestycyjne", "odbiorcy detaliczni"],
  },
  IT: {
    offer: ["wdrożenia CRM", "automatyzacje", "integracje API", "outsourcing dev"],
    need: ["leadów sprzedażowych", "partnerów wdrożeniowych", "specjalistów QA", "chmury"],
  },
  HoReCa: {
    offer: ["zaopatrzenie restauracji", "kawa specialty", "sprzęt kuchenny", "obsługa eventów"],
    need: ["lokalnych dostawców", "odbiorców B2B", "logistyki chłodniczej", "franczyzobiorców"],
  },
};

const industryMain = document.querySelector("#industryMain");
const offerSelect = document.querySelector("#offerSelect");
const needSelect = document.querySelector("#needSelect");
const stateToggle = document.querySelector("#stateToggle");
const guestNav = document.querySelector('[data-nav="guest"]');
const authNav = document.querySelector('[data-nav="auth"]');

function fillSelect(selectEl, values) {
  selectEl.innerHTML = "";
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    selectEl.appendChild(option);
  });
}

function setupIndustryOptions() {
  Object.keys(data).forEach((industry, index) => {
    const option = document.createElement("option");
    option.value = industry;
    option.textContent = industry;
    if (index === 0) option.selected = true;
    industryMain.appendChild(option);
  });
}

function applyIndustry(industry) {
  const industryData = data[industry];
  if (!industryData) return;
  fillSelect(offerSelect, industryData.offer);
  fillSelect(needSelect, industryData.need);
}

setupIndustryOptions();
applyIndustry(industryMain.value);

industryMain.addEventListener("change", (event) => {
  applyIndustry(event.target.value);
});

stateToggle.addEventListener("click", () => {
  guestNav.classList.toggle("hidden");
  authNav.classList.toggle("hidden");
});
