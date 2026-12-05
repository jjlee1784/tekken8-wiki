// ▼ 여기에 Apps Script에서 배포한 웹 앱 URL(.../exec)을 붙여넣으세요 ▼
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwvnrjqMxAsTu6VJNSZ6nQNvE3ryZmH8VQdP293xmVD-FZDK38T-nzS6Xr0aSElRm2cXg/exec";

let currentChar = null;
let currentFilter = "ALL";

// 초기 실행
document.addEventListener("DOMContentLoaded", () => {
  renderCharacterGrid();
});

// [화면 1] 캐릭터 그리드 렌더링
function renderCharacterGrid() {
  const keyword = document.getElementById("char-search").value.trim().toLowerCase();
  const grid = document.getElementById("character-grid");
  grid.innerHTML = "";

  const filtered = CHARACTERS.filter(c => c.name.toLowerCase().includes(keyword));

  filtered.forEach(char => {
    const card = document.createElement("div");
    card.className = "char-card";
    
    const imgHtml = char.image 
      ? `<img src="${char.image}" alt="${char.name}" class="char-thumb" onerror="this.style.display='none'">`
      : `<div class="char-thumb-placeholder">🥊</div>`;

    card.innerHTML = `
      ${imgHtml}
      <div class="char-card-body">
        <span class="char-badge">주력기 ${char.moves.length}종 구축 완료</span>
        <h3>${char.name}</h3>
        <p>격투 스타일: ${char.style} · 난이도: ${char.difficulty}</p>
        <p style="margin-top:8px;">${char.summary}</p>
      </div>
    `;
    card.onclick = () => openDetail(char.id);
    grid.appendChild(card);
  });
}

// 홈 화면 전환
function showHome() {
  document.getElementById("home-view").classList.remove("hidden");
  document.getElementById("detail-view").classList.add("hidden");
}

// [화면 2 & 3] 캐릭터 상세 열기
async function openDetail(charId) {
  currentChar = CHARACTERS.find(c => c.id === charId);
  currentFilter = "ALL";

  document.getElementById("home-view").classList.add("hidden");
  document.getElementById("detail-view").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });

  document.querySelectorAll(".filter-btn").forEach((btn, idx) => {
    btn.classList.toggle("active", idx === 0);
  });

  const profileImgHtml = currentChar.image
    ? `<img src="${currentChar.image}" alt="${currentChar.name}" class="profile-portrait" onerror="this.style.display='none'">`
    : `<div class="profile-portrait-placeholder">🥊</div>`;

  document.getElementById("char-profile").innerHTML = `
    <div class="profile-left">
      ${profileImgHtml}
      <div>
        <h1>${currentChar.name}</h1>
        <div class="profile-meta">격투 스타일: ${currentChar.style} | 난이도: ${currentChar.difficulty}</div>
        <p style="margin-top:8px; color:#cbd2e0;">${currentChar.summary}</p>
      </div>
    </div>
  `;

  renderMoveTable();
  await renderCombos();
}

// 프레임 필터 설정
function setMoveFilter(filterType, btnEl) {
  currentFilter = filterType;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btnEl.classList.add("active");
  renderMoveTable();
}

// 기술표 렌더링
function renderMoveTable() {
  const tbody = document.getElementById("move-table-body");
  tbody.innerHTML = "";

  const filteredMoves = currentChar.moves.filter(m => {
    if (currentFilter === "ALL") return true;
    if (currentFilter === "PUNISH") {
      const guardVal = parseInt(m.guard, 10);
      return !isNaN(guardVal) && guardVal <= -10;
    }
    if (currentFilter === "HOMING") return m.homing === true;
    return m.hitLevel.includes(currentFilter);
  });

  filteredMoves.forEach(m => {
    const guardNum = parseInt(m.guard, 10);
    let guardClass = "minus-safe";
    if (guardNum > 0 || m.guard === "가불") guardClass = "plus";
    else if (guardNum <= -10) guardClass = "minus-punish";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${m.name}</strong></td>
      <td><span class="cmd-badge">${m.cmd}</span></td>
      <td>${m.hitLevel}</td>
      <td>${m.startup}</td>
      <td class="${guardClass}">${m.guard}</td>
      <td>${m.hit}</td>
      <td style="color:#9aa1b2;">${m.note}</td>
    `;
    tbody.appendChild(tr);
  });
}

// 구글 스프레드시트에서 공용 콤보 불러오기 (Read)
async function renderCombos() {
  const list = document.getElementById("combo-list");
  list.innerHTML = `<p style="color:#9aa1b2;">구글 드라이브 DB에서 콤보 목록을 불러오는 중...</p>`;

  try {
    const res = await fetch(SCRIPT_URL);
    const allCombos = await res.json();
    const sharedCombos = allCombos
      .filter(c => c.charId === currentChar.id)
      .reverse(); // 최신 등록순

    list.innerHTML = "";

    // 기본 추천 콤보 표시
    currentChar.defaultCombos.forEach(c => {
      const item = document.createElement("div");
      item.className = "combo-item";
      item.innerHTML = `
        <div>
          <div class="combo-starter">[기본 추천] 시동기: ${c.starter}</div>
          <div class="combo-route">${c.route}</div>
          <div class="combo-info">대미지: <strong>${c.damage}</strong> · 작성자: ${c.author}</div>
        </div>
      `;
      list.appendChild(item);
    });

    // 구글 시트에 저장된 공용 콤보 표시
    sharedCombos.forEach(c => {
      const item = document.createElement("div");
      item.className = "combo-item";
      item.innerHTML = `
        <div>
          <div class="combo-starter">시동기: ${c.starter}</div>
          <div class="combo-route">${c.route}</div>
          <div class="combo-info">대미지: <strong>${c.damage}</strong> · 작성자: ${c.author}</div>
        </div>
        <button class="delete-btn" onclick="deleteCombo('${c.id}')">삭제</button>
      `;
      list.appendChild(item);
    });
  } catch (err) {
    console.error("구글 시트 연동 오류:", err);
    list.innerHTML = `<p style="color:#ff595e;">구글 시트 연결에 실패했습니다. SCRIPT_URL과 배포 권한(모든 사용자)을 확인해주세요.</p>`;
  }
}

// 새 공용 콤보 등록 (Create)
async function addCombo(e) {
  e.preventDefault();
  const btn = e.target.querySelector(".submit-btn");
  btn.disabled = true;
  btn.textContent = "시트에 저장 중...";

  const payload = {
    action: "add",
    id: String(Date.now()),
    charId: currentChar.id,
    starter: document.getElementById("combo-starter").value.trim(),
    route: document.getElementById("combo-route").value.trim(),
    damage: document.getElementById("combo-damage").value.trim(),
    author: document.getElementById("combo-author").value.trim()
  };

  try {
    await fetch(SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    document.getElementById("combo-form").reset();
    await renderCombos();
  } finally {
    btn.disabled = false;
    btn.textContent = "콤보 등록하기";
  }
}

// 공용 콤보 삭제 (Delete)
async function deleteCombo(comboId) {
  await fetch(SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action: "delete", id: comboId })
  });
  await renderCombos();
}