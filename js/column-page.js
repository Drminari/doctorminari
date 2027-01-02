/* 칼럼 페이지: 주소 뒤 #번호 가 있으면 해당 글, 없으면 목록 */
const KEY = document.body.querySelector("#view").dataset.cat;
const LIST = POSTS.filter(p => p.category === KEY);
/* 오른쪽 아래에 고정되는 이전 · 목록 · 다음 버튼 */
function pager(i) {
  const b = (n, label) => LIST[n] ? `<a href="#${n}" title="${LIST[n].title}">${label}</a>` : `<span aria-disabled="true">${label}</span>`;
  return `<nav class="pager" aria-label="칼럼 이동">${b(i - 1, "← 이전")}<a href="#">목록</a>${b(i + 1, "다음 →")}</nav>`;
}
function render() {
  const p = LIST[location.hash.slice(1)];
  const view = $("#view");
  if (location.hash && p) {
    view.innerHTML = `<article class="sheet"><h2>${p.title}</h2><small>${p.date} · ${p.min}분</small><p><b>${p.summary}</b></p>` +
      (p.image ? `<img class="cover" src="${p.image}" alt="${p.title} 표지">` : "") +
      p.body.map(t => `<div style="margin-bottom:1.1em">${fmt(t)}</div>`).join("") + `</article>` + pager(Number(location.hash.slice(1)));
  } else {
    view.innerHTML = LIST.map((x, i) => `<a class="item" href="#${i}">${x.image ? `<img class="thumb" src="${x.image}" alt="" loading="lazy">` : ""}<h3>${x.title}</h3><p>${x.summary}</p><small>${x.date} · ${x.min}분</small></a>`).join("");
  }
  scrollTo(0, 0);
}
addEventListener("hashchange", render);
render();
