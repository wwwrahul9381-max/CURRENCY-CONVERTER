const currencies = ["USD","INR","EUR","GBP","JPY","AUD","CAD","CHF","CNY"];

const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

// Load dropdown
currencies.forEach(currency => {
    fromCurrency.add(new Option(currency, currency));
    toCurrency.add(new Option(currency, currency));
});

// Convert function
async function convert() {
    let amount = document.getElementById("amount").value;
    let from = fromCurrency.value;
    let to = toCurrency.value;

    if(amount === "") {
        alert("Enter amount");
        return;
    }

    document.getElementById("result").innerText = "Converting... ⏳";

    let url = `https://api.exchangerate-api.com/v4/latest/${from}`;

    let response = await fetch(url);
    let data = await response.json();

    let rate = data.rates[to];
    let result = amount * rate;

    document.getElementById("result").innerText =
        `${amount} ${from} = ${result.toFixed(2)} ${to}`;
}

// Swap function
function swap() {
    let temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
}

// Dark mode
function toggleMode() {
    document.body.classList.toggle("dark");
}