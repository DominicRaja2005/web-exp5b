function convertCurrency() {
  let amount = document.getElementById("amount").value;
  let from = document.getElementById("fromCurrency").value;
  let to = document.getElementById("toCurrency").value;

  if (amount <= 0) {
    document.getElementById("output").innerHTML = "⚠️ Please enter a valid amount.";
    return;
  }

  // Static exchange rates (for demo purpose)
  let rates = {
    "INR": { "USD": 0.012, "EUR": 0.011, "GBP": 0.0096, "INR": 1 },
    "USD": { "INR": 83.0, "EUR": 0.92, "GBP": 0.79, "USD": 1 },
    "EUR": { "INR": 90.0, "USD": 1.09, "GBP": 0.86, "EUR": 1 },
    "GBP": { "INR": 104.0, "USD": 1.27, "EUR": 1.16, "GBP": 1 }
  };

  let converted = amount * rates[from][to];

  document.getElementById("output").innerHTML =
    amount + " " + from + " = <b>" + converted.toFixed(2) + " " + to + "</b>";
}
