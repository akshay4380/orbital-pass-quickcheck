const $ = (id) => document.getElementById(id);
const setStatus = (m) => { $("status").textContent = m; setTimeout(() => ($("status").textContent = ""), 2000); };
const load = () => chrome.storage.local.get({ targets: ["25544"], links: [] });
async function render() {
  const { targets, links } = await load();
  $("targetList").replaceChildren(...targets.map((id) => {
    const li = document.createElement("li");
    const a = Object.assign(document.createElement("a"), { href: `https://celestrak.org/NORAD/elements/gp.php?CATNR=${encodeURIComponent(id)}&FORMAT=TLE`, target: "_blank", textContent: `NORAD ${id}` });
    const del = Object.assign(document.createElement("button"), { className: "del", textContent: "x", onclick: async () => { await chrome.storage.local.set({ targets: targets.filter((t) => t !== id) }); render(); } });
    li.append(a, del); return li;
  }));
  $("linkList").replaceChildren(...links.map((item, idx) => {
    const li = document.createElement("li");
    const a = Object.assign(document.createElement("a"), { href: item.url, target: "_blank", textContent: item.title || item.url });
    const del = Object.assign(document.createElement("button"), { className: "del", textContent: "x", onclick: async () => { await chrome.storage.local.set({ links: links.filter((_, i) => i !== idx) }); render(); } });
    li.append(a, del); return li;
  }));
}
$("saveTabBtn").onclick = async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.url) return;
  const { links } = await load();
  if (!links.some((x) => x.url === tab.url)) { await chrome.storage.local.set({ links: [{ title: tab.title, url: tab.url }, ...links].slice(0, 12) }); setStatus("Saved."); render(); }
};
$("noradForm").onsubmit = async (e) => {
  e.preventDefault(); const id = $("noradInput").value.trim();
  if (!/^\d+$/.test(id)) return setStatus("Digits only.");
  const { targets } = await load();
  if (!targets.includes(id)) { await chrome.storage.local.set({ targets: [id, ...targets] }); $("noradInput").value = ""; setStatus("Added."); render(); }
};
render();
