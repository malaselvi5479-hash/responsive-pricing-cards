
const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");

const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");

// Monthly pricing
function showMonthly() {
    prices.forEach(price => {
        price.textContent = price.dataset.monthly;
    });

    units.forEach(unit => {
        unit.textContent = "per month";
    });

    monthlyButton.classList.add("active");
    yearlyButton.classList.remove("active");

    monthlyButton.setAttribute("aria-pressed", "true");
    yearlyButton.setAttribute("aria-pressed", "false");
}

// Yearly pricing
function showYearly() {
    prices.forEach(price => {
        price.textContent = price.dataset.yearly;
    });

    units.forEach(unit => {
        unit.textContent = "per year";
    });

    yearlyButton.classList.add("active");
    monthlyButton.classList.remove("active");

    yearlyButton.setAttribute("aria-pressed", "true");
    monthlyButton.setAttribute("aria-pressed", "false");
}

// Button click events
monthlyButton.addEventListener("click", showMonthly);
yearlyButton.addEventListener("click", showYearly);

// Default view
showMonthly();

// Plan selection buttons
const planButtons = document.querySelectorAll(".choose-btn");

planButtons.forEach(button => {
    button.addEventListener("click", function() {
        const planName = button.closest(".card").querySelector("h3").textContent;

        alert("You selected the " + planName + " plan!");
    });
});

