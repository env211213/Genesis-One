const fmt = (v) => (v < 0 ? "−$" : "$") + Math.abs(Number(v)).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
fetch("snap.json?t=" + Date.now())
  .then((r) => r.json())
  .then((d) => {
    document.querySelector("#timestamp").textContent = d.timestamp_hkt;
    const total = document.querySelector("#total");
    total.textContent = fmt(d.total.value);
    if (d.total.value < 0) total.classList.add("down");
    const s = document.querySelector("#summary");
    s.innerHTML = "Total C/F " + fmt(d.total.cf) + " &nbsp;·&nbsp; Total PnL <span class=\"" + (d.total.pnl < 0 ? "down" : "up") + "\">" + fmt(d.total.pnl) + "</span>";
    const body = document.querySelector("#rows");
    d.rows.forEach((row) => {
      const tr = document.createElement("tr");
      const label = document.createElement("td"); label.textContent = row.label; tr.appendChild(label);
      [row.cf, row.value, row.pnl].forEach((v, i) => {
        const td = document.createElement("td");
        td.className = "num" + (i >= 1 ? (v < 0 ? " down" : v > 0 ? " up" : "") : "");
        td.textContent = fmt(v);
        tr.appendChild(td);
      });
      body.appendChild(tr);
    });
  });
