/* 칼럼 페이지: 주소 뒤 #번호 가 있으면 해당 글, 없으면 목록 */
const KEY = document.body.querySelector("#view").dataset.cat;
const LIST = POSTS.filter(p => p.category === KEY);
function render() {
  const p = LIST[location.hash.slice(1)];
  const view = $("#view");
  if (location.hash && p) {
    view.innerHTML = `<p><a href="#">← 목록</a></p><article class="sheet"><h2>${p.title}</h2><small>${p.date} · ${p.min}분</small><p><b>${p.summary}</b></p>` +
      p.body.map(t => `<div style="margin-bottom:1.1em">${fmt(t)}</div>`).join("") + `</article><p><a href="#">← 목록</a></p>`;
  } else {
    view.innerHTML = LIST.map((x, i) => `<a class="item" href="#${i}"><h3>${x.title}</h3><p>${x.summary}</p><small>${x.date} · ${x.min}분</small></a>`).join("");
  }
  scrollTo(0, 0);
}
addEventListener("hashchange", render);
render();
