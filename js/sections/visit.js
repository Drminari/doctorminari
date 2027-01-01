/* 방문자 카운터: 브라우저 탭 세션당 1회만 증가 (날짜는 한국 시간 기준) */
async function initVisit() {
  const day = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10);
  let counted = false;
  try { counted = sessionStorage.getItem("visit") === day; } catch (e) {}
  const load = async (key, id) => {
    try {
      const r = await fetch(`https://abacus.jasoncameron.dev/${counted ? "get" : "hit"}/${SITE.counterName}/${key}`);
      if (!r.ok) return false;
      $(id).textContent = (await r.json()).value.toLocaleString();
      return true;
    } catch (e) { return false; }
  };
  const ok = await Promise.all([load("day-" + day, "#vToday"), load("total", "#vTotal")]);
  if (ok.every(Boolean)) { try { sessionStorage.setItem("visit", day); } catch (e) {} }
}
