const services = [
  { name: "somervillema.gov", url: "https://www.somervillema.gov/" },
  { name: "Connect", url: "https://connect.somervillema.gov/" },
  { name: "MyRec", url: "https://somervillema.myrec.com/", statusPage: "https://www.myrec.com/status-history/", statusLabel: "MyRec status page" },
  { name: "Legistar", url: "https://somervillema.legistar.com/", statusPage: "https://status.granicus.com/", statusLabel: "Granicus status page" },
  { name: "Jotform", url: "https://www.jotform.com/", api: "https://status.jotform.com/api/v2/status.json", statusPage: "https://status.jotform.com/", statusLabel: "Jotform status page" },
];

// Cross-origin responses are opaque without CORS, so this only proves the server answered.
async function ping(url) {
  await fetch(url, { mode: "no-cors", cache: "no-store", signal: AbortSignal.timeout(10000) });
  return ["up", "Reachable"];
}

async function statuspage(url) {
  const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(10000) });
  const { status } = await res.json();
  const level = { none: "up", critical: "down" }[status.indicator] || "degraded";
  return [level, status.description];
}

const list = document.querySelector(".services");
const rows = services.map((service) => {
  const row = document.createElement("li");
  const link = Object.assign(document.createElement("a"), { href: service.url, textContent: service.name });
  const state = Object.assign(document.createElement("span"), { className: "state", textContent: "Checking…" });
  const name = document.createElement("div");
  name.append(link);
  if (service.statusPage) {
    name.append(Object.assign(document.createElement("a"), { className: "official", href: service.statusPage, textContent: service.statusLabel }));
  }
  row.append(name, state);
  list.append(row);
  return { ...service, state };
});

async function check() {
  await Promise.all(rows.map(async ({ url, api, state }) => {
    let result;
    try {
      result = api ? await statuspage(api).catch(() => ping(url)) : await ping(url);
    } catch {
      result = ["down", "Unreachable"];
    }
    state.className = `state ${result[0]}`;
    state.textContent = result[1];
  }));
  document.querySelector(".checked").textContent = `Last checked ${new Date().toLocaleTimeString()}. Refreshes every minute.`;
}

check();
setInterval(check, 60000);
