// Select input fields and output elements
const roomsAvailable = document.getElementById("roomsAvailable");
const roomsSold = document.getElementById("roomsSold");
const totalRevenue = document.getElementById("totalRevenue");

const occupancy = document.getElementById("occupancy");
const adr = document.getElementById("adr");
const revpar = document.getElementById("revpar");

// Formatters
const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const percentFormatter = new Intl.NumberFormat("en-US", {
  style: "percent",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

// Event listeners
[roomsAvailable, roomsSold, totalRevenue].forEach((input) =>
  input.addEventListener("input", calculateKPIs)
);

function calculateKPIs() {
  const available = parseFloat(roomsAvailable.value);
  const sold = parseFloat(roomsSold.value);
  const revenue = parseFloat(totalRevenue.value);

  // Occupancy
  let occ = "N/A";
  if (available > 0 && sold >= 0) {
    occ = percentFormatter.format(sold / available);
  }

  // ADR
  let adrValue = "N/A";
  if (sold > 0 && revenue >= 0) {
    adrValue = currencyFormatter.format(revenue / sold);
  }

  // RevPAR
  let revparValue = "N/A";
  if (available > 0 && revenue >= 0) {
    revparValue = currencyFormatter.format(revenue / available);
  }

  occupancy.textContent = occ;
  adr.textContent = adrValue;
  revpar.textContent = revparValue;
}
