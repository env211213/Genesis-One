const fmt = (v) => "$" + Number(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
fetch("aum.json?t=" + Date.now())
  .then((r) => r.json())
  .then((d) => {
    document.querySelector("#timestamp").textContent = d.timestamp_hkt;
    document.querySelector("#total").textContent = fmt(d.total_usd);
    const sign = d.change_usd > 0 ? "+" : d.change_usd < 0 ? "−" : "";
    const cls = d.change_usd > 0 ? "up" : d.change_usd < 0 ? "down" : "";
    const el = document.querySelector("#change");
    el.className = "change " + cls;
    el.textContent = sign + fmt(Math.abs(d.change_usd)).slice(0) + " (" + (d.change_pct > 0 ? "+" : "") + d.change_pct.toFixed(2) + "%) vs " + d.previous_timestamp_hkt;
    const body = document.querySelector("#wallets");
    d.wallets.forEach((w) => {
      const tr = document.createElement("tr");
      [w.n, w.label, w.platform].forEach((t) => { const td = document.createElement("td"); td.textContent = t; tr.appendChild(td); });
      const td = document.createElement("td"); td.className = "num"; td.textContent = fmt(w.value_usd); tr.appendChild(td);
      body.appendChild(tr);
    });
  })
  .catch(() => { document.querySelector("#timestamp").textContent = "Could not load aum.json"; });
