const income = document.getElementById("income");
const days = document.getElementById("days");
const hours = document.getElementById("hours");
const overhead = document.getElementById("overhead");
const vacation = document.getElementById("vacation");

const incomeOut = document.getElementById("incomeOut");
const daysOut = document.getElementById("daysOut");
const hoursOut = document.getElementById("hoursOut");
const overheadOut = document.getElementById("overheadOut");
const vacationOut = document.getElementById("vacationOut");

const rateHourly = document.getElementById("rateHourly");
const rateDaily = document.getElementById("rateDaily");
const rateProject = document.getElementById("rateProject");
const copyBtn = document.getElementById("copyBtn");

function fmtUSD(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

function calculate() {
  const target = Number(income.value);
  const billableDays = Number(days.value);
  const billableHours = Number(hours.value);
  const overheadPct = Number(overhead.value);
  const vacationDays = Number(vacation.value);

  const effectiveDays = Math.max(billableDays - vacationDays, 1);
  const totalHours = effectiveDays * billableHours;

  const requiredRevenue = target * (1 + overheadPct / 100);
  const hourly = requiredRevenue / totalHours;
  const daily = hourly * billableHours;

  incomeOut.textContent = fmtUSD(target);
  daysOut.textContent = billableDays;
  hoursOut.textContent = billableHours;
  overheadOut.textContent = overheadPct + "%";
  vacationOut.textContent = vacationDays;

  rateHourly.textContent = fmtUSD(hourly);
  rateDaily.textContent = fmtUSD(daily);
  rateProject.textContent = fmtUSD(hourly * 20);

  return { hourly, daily };
}

[income, days, hours, overhead, vacation].forEach((el) =>
  el.addEventListener("input", calculate)
);

copyBtn.addEventListener("click", () => {
  const text =
    "My recommended freelance rates (RateWise):\n" +
    "Hourly: " + rateHourly.textContent + "\n" +
    "Daily: " + rateDaily.textContent + "\n" +
    "Per project (20h): " + rateProject.textContent;

  navigator.clipboard
    .writeText(text)
    .then(() => {
      copyBtn.textContent = "Copied!";
      setTimeout(() => (copyBtn.textContent = "Copy rates"), 1600);
    })
    .catch(() => {
      copyBtn.textContent = "Copy failed";
      setTimeout(() => (copyBtn.textContent = "Copy rates"), 1600);
    });
});

calculate();
