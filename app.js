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
function openDetail(charId) {
  currentChar = CHARACTERS.find(c => c.id === charId);
  currentFilter = "ALL";

  document.getElementById("home-view").classList.add("hidden");
  document.getElementById("detail-view").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });

  // 필터 버튼 초기화
  document.querySelectorAll(".filter-btn").forEach((btn, idx) => {
    btn.classList.toggle("active", idx === 0);
  });

  // 프로필 카드 렌더링 (왼쪽 상단 초상화 포함)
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
  renderCombos();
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

// localStorage에서 콤보 불러오기
function getStoredCombos(charId) {
  const key = `tekken8_combos_v2_${charId}`;
  const saved = localStorage.getItem(key);
  if (saved) return JSON.parse(saved);
  
  localStorage.setItem(key, JSON.stringify(currentChar.defaultCombos));
  return currentChar.defaultCombos;
}

// 콤보 목록 렌더링
function renderCombos() {
  const list = document.getElementById("combo-list");
  list.innerHTML = "";
  const combos = getStoredCombos(currentChar.id);

  if (combos.length === 0) {
    list.innerHTML = `<p style="color:#9aa1b2;">등록된 콤보가 없습니다. 첫 콤보를 등록해보세요!</p>`;
    return;
  }

  combos.forEach(c => {
    const item = document.createElement("div");
    item.className = "combo-item";
    item.innerHTML = `
      <div>
        <div class="combo-starter">시동기: ${c.starter}</div>
        <div class="combo-route">${c.route}</div>
        <div class="combo-info">대미지: <strong>${c.damage}</strong> · 작성자: ${c.author}</div>
      </div>
      <button class="delete-btn" onclick="deleteCombo(${c.id})">삭제</button>
    `;
    list.appendChild(item);
  });
}

// 새 콤보 등록 (Create)
function addCombo(e) {
  e.preventDefault();
  const starter = document.getElementById("combo-starter").value.trim();
  const route = document.getElementById("combo-route").value.trim();
  const damage = document.getElementById("combo-damage").value.trim();
  const author = document.getElementById("combo-author").value.trim();

  const combos = getStoredCombos(currentChar.id);
  combos.unshift({
    id: Date.now(),
    starter,
    route,
    damage,
    author
  });

  localStorage.setItem(`tekken8_combos_v2_${currentChar.id}`, JSON.stringify(combos));
  document.getElementById("combo-form").reset();
  renderCombos();
}

// 콤보 삭제 (Delete)
function deleteCombo(comboId) {
  let combos = getStoredCombos(currentChar.id);
  combos = combos.filter(c => c.id !== comboId);
  localStorage.setItem(`tekken8_combos_v2_${currentChar.id}`, JSON.stringify(combos));
  renderCombos();
}