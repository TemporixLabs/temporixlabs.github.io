// The plot spans 10 ms. Derive each edge from the cycle number to avoid drift.
(() => {
  const byId = (id) => document.getElementById(id);
  const frequency = byId("frequency");
  const duty = byId("duty");
  const number = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 3 });

  function waveform(hz, percent) {
    if (percent === 0 || percent === 100) return "M0 " + (percent ? 50 : 150) + "H1000";
    let path = "M0 50";
    for (let cycle = 0; cycle * 100 < hz; cycle++) {
      const falling = ((cycle * 100 + percent) * 1000) / hz;
      const rising = ((cycle + 1) * 100000) / hz;
      if (falling >= 1000) return path + "H1000";
      path += "H" + falling + "V150H" + Math.min(rising, 1000);
      if ((cycle + 1) * 100 < hz) path += "V50";
    }
    return path;
  }

  function render() {
    const hz = frequency.valueAsNumber;
    const percent = duty.valueAsNumber;
    const period = 1000 / hz;
    const high = (period * percent) / 100;
    byId("signal").setAttribute("d", waveform(hz, percent));
    byId("hz").value = number.format(hz) + " Hz";
    byId("percent").value = number.format(percent) + " %";
    frequency.setAttribute("aria-valuetext", byId("hz").value);
    duty.setAttribute("aria-valuetext", byId("percent").value);
    byId("period").textContent = number.format(period) + " ms";
    byId("high").textContent = number.format(high) + " ms";
    byId("low").textContent = number.format(period - high) + " ms";
  }

  frequency.addEventListener("input", render);
  duty.addEventListener("input", render);
  byId("reset").addEventListener("click", () => {
    frequency.value = frequency.defaultValue;
    duty.value = duty.defaultValue;
    render();
  });
  render();
  document.querySelector(".controls").hidden = false;
})();
