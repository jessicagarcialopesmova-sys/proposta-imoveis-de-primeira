(() => {
  const plans = {
    3: { months: 3, monthly: 3500, label: "3 meses" },
    6: { months: 6, monthly: 3000, label: "6 meses" }
  };
  const formatBRL = (value) => new Intl.NumberFormat("pt-BR", {
    style: "currency", currency: "BRL", maximumFractionDigits: 0
  }).format(value);
  const buttons = [...document.querySelectorAll(".term-option")];
  const monthlyFee = document.getElementById("monthly-fee");
  const termCaption = document.getElementById("term-caption");
  const contractTotal = document.getElementById("contract-total");
  const savingsMonthly = document.getElementById("savings-monthly");
  const savingsTotal = document.getElementById("savings-total");
  const savingsRow = document.getElementById("savings-row");
  const recommendedLabel = document.getElementById("recommended-label");
  const printSelection = document.getElementById("print-selection");

  function selectPlan(months) {
    const plan = plans[months];
    if (!plan) return;
    const total = plan.monthly * plan.months;
    const monthlySavings = Math.max(0, 3500 - plan.monthly);
    const savings = monthlySavings * plan.months;
    buttons.forEach((button) => {
      const selected = Number(button.dataset.months) === plan.months;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    monthlyFee.innerHTML = `${formatBRL(plan.monthly)}<span> / mês</span>`;
    termCaption.textContent = `Contrato de ${plan.months} meses · Google Ads + Meta Ads`;
    contractTotal.textContent = formatBRL(total);
    savingsMonthly.textContent = formatBRL(monthlySavings);
    savingsTotal.textContent = formatBRL(savings);
    savingsRow.setAttribute("aria-label", `Economia total de ${formatBRL(savings)} em relação à referência de três mil e quinhentos reais por mês`);
    recommendedLabel.textContent = plan.months === 6 ? "MAIOR CONTINUIDADE" : "CICLO INICIAL";
    printSelection.textContent = `Plano selecionado: ${plan.label} · ${formatBRL(plan.monthly)} por mês · Total: ${formatBRL(total)}.`;
    document.documentElement.dataset.selectedPlan = String(plan.months);
  }
  buttons.forEach((button) => button.addEventListener("click", () => selectPlan(Number(button.dataset.months))));
  document.getElementById("print-button").addEventListener("click", () => window.print());
  document.getElementById("next-button").addEventListener("click", () => {
    document.getElementById("investimento").scrollIntoView({ behavior: "smooth", block: "start" });
    buttons[0].focus({ preventScroll: true });
  });
  selectPlan(6);
})();
