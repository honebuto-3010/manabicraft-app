// ▼ 後半の構成部分（let currentStageId = 1; 以降）を以下に差し替え
let currentStageId = 1;
let wires = [];
let selectedPinId = null;
let sosInterval = null;
let switchOn = true; // 上級・防災ステージ用スイッチ状態
let switch2On = false; // ← この1行を追加
let buzzerOsc = null;
let buzzerCtx = null;

function controlBuzzerSound(shouldPlay) {
    if (shouldPlay && !buzzerOsc) {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!buzzerCtx) buzzerCtx = new AudioCtx();
            if (buzzerCtx.state === "suspended") buzzerCtx.resume();

            buzzerOsc = buzzerCtx.createOscillator();
            const gain = buzzerCtx.createGain();
            buzzerOsc.type = "square"; // レトロな電子ブザー音
            buzzerOsc.frequency.setValueAtTime(880, buzzerCtx.currentTime); // ピーッという高い音
            gain.gain.setValueAtTime(0.06, buzzerCtx.currentTime); // 驚かない優しい音量

            buzzerOsc.connect(gain);
            gain.connect(buzzerCtx.destination);
            buzzerOsc.start();
        } catch (e) {}
    } else if (!shouldPlay && buzzerOsc) {
        try {
            buzzerOsc.stop();
            buzzerOsc.disconnect();
        } catch (e) {}
        buzzerOsc = null;
    }
}

function loadStage(stageId) {
    currentStageId = stageId;
    wires = [];
        // ステージを切り替えたらステップ誘導カードは閉じる
    const hintDrawer = document.getElementById("hintDrawer");
    if (hintDrawer) hintDrawer.style.display = "none";

    selectedPinId = null;
    switchOn = true; // ステージ切り替え時にスイッチをONに初期化

    const stage = STAGES[stageId];
    document.getElementById("stageSubtitle").textContent = stage.subtitle;
    document.getElementById("stageTitle").textContent = stage.title;
    document.getElementById("howtoText").textContent = stage.howto;

    const partsListEl = document.getElementById("partsList");
    partsListEl.innerHTML = stage.parts.map(p => `<li>${p}</li>`).join("");

    updateStatusCard("normal", "💡", "右のボードの端子（●）を2つ順番にタップして、線でつないでみよう！（線はタップで消せます）");
    renderBoard();
}

// クリア済みステージの読み込み（オフラインでも保存）
let clearedStages = JSON.parse(localStorage.getItem("manabi_led_cleared") || "[]");

function markStageCleared(stageId) {
    if (!clearedStages.includes(stageId)) {
        clearedStages.push(stageId);
        localStorage.setItem("manabi_led_cleared", JSON.stringify(clearedStages));
    }
    updateHeaderNav();
}

function updateStatusCard(type, icon, msg, showNext = false) {
    const card = document.getElementById("statusCard");
    card.className = "status-card" + (type !== "normal" ? ` ${type}` : "");
    document.getElementById("statusIcon").textContent = icon;
    document.getElementById("statusMessage").textContent = msg;

    const nextBtn = document.getElementById("nextStartBtn");
    const stageIds = Object.keys(STAGES).map(Number).sort((a, b) => a - b);
    const currentIndex = stageIds.indexOf(currentStageId);
    const nextStageId = stageIds[currentIndex + 1];

    if (showNext && nextStageId) {
        nextBtn.style.display = "inline-block";
        nextBtn.onclick = () => selectStage(nextStageId);
    } else {
        nextBtn.style.display = "none";
    }
}

function renderBoard() {
    const stage = STAGES[currentStageId];
    const toolbar = document.querySelector(".board-toolbar");

        // ▼ 番外編（図解イラスト＆解説専用ステージ）の場合の処理を追加！
    if (stage.isInfoOnly) {
        if (toolbar) toolbar.style.display = "none"; // ツールバーを隠す
        controlBuzzerSound(false);
        markStageCleared(currentStageId); // 開いたら学習済み★にする
        updateStatusCard("success", "📖", "【防災サバイバル知識】右の図解イラストと下の『仕組みを詳しく見る』で手順を確認しよう！", true);
        document.getElementById("partsLayer").innerHTML = stage.drawParts();
        document.getElementById("wiresLayer").innerHTML = "";
        document.getElementById("pinsLayer").innerHTML = "";
        return;
    }
       // 通常の配線ステージではツールバーを表示する
    if (toolbar) toolbar.style.display = "flex";

    // ▼ 最後の引数に switch2On を追加
    const result = wires.length > 0 ? stage.checkCircuit(wires, switchOn, switch2On) : { lit: false };
    controlBuzzerSound(Boolean(result.isBuzzer));

    if (wires.length > 0) {
        const isSuccess = result.type === "success";
        if (isSuccess) markStageCleared(currentStageId);
        updateStatusCard(result.type, result.icon, result.msg, isSuccess);
    } else {
        updateStatusCard("normal", "💡", "右のボードの端子（●）を2つ順番にタップして、線でつないでみよう！（線はタップで消せます）", false);
    }

    // 1. 部品イラスト描画（▼ 最後の引数に switch2On を追加）
    const partsLayer = document.getElementById("partsLayer");
    partsLayer.innerHTML = stage.drawParts(result.lit, switchOn, switch2On);

    // スイッチ1タップイベント登録
    const swEl = partsLayer.querySelector("#interactiveSwitch");
    if (swEl) {
        swEl.addEventListener("click", () => {
            switchOn = !switchOn;
            renderBoard();
        });
    }

    // ▼ スイッチ2タップイベント登録（STAGE 8用）を追加
    const sw2El = partsLayer.querySelector("#interactiveSwitch2");
    if (sw2El) {
        sw2El.addEventListener("click", () => {
            switch2On = !switch2On;
            renderBoard();
        });
    }


    // 2. 配線描画（タップで1本ずつ削除可能）
    const wiresLayer = document.getElementById("wiresLayer");
    wiresLayer.innerHTML = wires.map(([idA, idB], index) => {
        const pA = stage.pins.find(p => p.id === idA);
        const pB = stage.pins.find(p => p.id === idB);
        if (!pA || !pB) return "";
        const strokeColor = result.lit ? "#eab308" : "#334155";
        return `
            <g class="wire-group" data-wire-index="${index}">
                <line x1="${pA.x}" y1="${pA.y}" x2="${pB.x}" y2="${pB.y}"
                      stroke="transparent" stroke-width="22" stroke-linecap="round"/>
                <line class="wire-line" x1="${pA.x}" y1="${pA.y}" x2="${pB.x}" y2="${pB.y}"
                      stroke="${strokeColor}" stroke-width="6" stroke-linecap="round"/>
            </g>
        `;
    }).join("");

    wiresLayer.querySelectorAll(".wire-group").forEach(group => {
        group.addEventListener("click", () => {
            const idx = Number(group.dataset.wireIndex);
            wires.splice(idx, 1);
            selectedPinId = null;
            renderBoard();
        });
    });

    // 3. 端子（ピン）描画（iPad向けに透明な大きめタップ領域を追加）
    const pinsLayer = document.getElementById("pinsLayer");
    pinsLayer.innerHTML = stage.pins.map(pin => {
        const isSelected = selectedPinId === pin.id;
        return `
            <g class="pin-group" data-pin-id="${pin.id}" style="cursor: pointer;">
                <circle cx="${pin.x}" cy="${pin.y}" r="26" fill="transparent" />
                <circle cx="${pin.x}" cy="${pin.y}" r="16"
                        fill="${pin.color}" stroke="#ffffff" stroke-width="3"
                        class="pin-circle ${isSelected ? 'pin-selected' : ''}" />
                <text x="${pin.x}" y="${pin.y + 34}" text-anchor="middle"
                      font-size="11" font-weight="bold" fill="#1e293b">${pin.label}</text>
            </g>
        `;
    }).join("");

    pinsLayer.querySelectorAll(".pin-group").forEach(group => {
        group.addEventListener("click", () => {
            handlePinClick(group.dataset.pinId);
        });
    });
}

function handlePinClick(pinId) {
    if (!selectedPinId) {
        selectedPinId = pinId;
        renderBoard();
        return;
    }

    if (selectedPinId === pinId) {
        selectedPinId = null;
        renderBoard();
        return;
    }

    const exists = wires.some(w =>
        (w[0] === selectedPinId && w[1] === pinId) ||
        (w[0] === pinId && w[1] === selectedPinId)
    );

    if (!exists) {
        wires.push([selectedPinId, pinId]);
    }

    selectedPinId = null;
    renderBoard();
}

document.getElementById("resetWireBtn").addEventListener("click", () => {
    wires = [];
    selectedPinId = null;
    updateStatusCard("normal", "💡", "配線をリセットしました。端子（●）を2つタップしてつないでみよう！");
    renderBoard();
});

// =========================================
// ステージ選択モーダル＆ナビゲーション制御
// =========================================
const lanternScreen = document.getElementById("lanternScreen");
const modeWhiteBtn = document.getElementById("modeWhiteBtn");
const modeWarmBtn = document.getElementById("modeWarmBtn");
const modeSosBtn = document.getElementById("modeSosBtn");
const lanternModeBtn = document.getElementById("lanternModeBtn");

const stageModal = document.getElementById("stageModal");
const stageFilterBar = document.getElementById("stageFilterBar");
const stageGrid = document.getElementById("stageGrid");
let selectedCategory = "すべて";

// tabLabel の「初級：〜」「応用2：〜」から数字を除いたカテゴリー名を自動抽出
function getStageCategory(stage) {
    if (stage.category) return stage.category;
    if (stage.tabLabel && stage.tabLabel.includes("：")) {
        return stage.tabLabel.split("：")[0].replace(/[0-9０-９]+$/, "");
    }
    return "その他";
}

function getSortedStageIds() {
    return Object.keys(STAGES).map(Number).sort((a, b) => a - b);
}

// ヘッダーの「◀」「ステージ一覧（1 / 20）」「▶」を更新
function updateHeaderNav() {
    const ids = getSortedStageIds();
    const idx = ids.indexOf(currentStageId);
    const isStar = clearedStages.includes(currentStageId) ? "★ " : "";
    const labelEl = document.getElementById("currentStageLabel");
    if (labelEl) {
        labelEl.textContent = `📋 ${isStar}STAGE ${currentStageId} / 全${ids.length}問`;
    }
    const prevBtn = document.getElementById("prevStageBtn");
    const nextBtn = document.getElementById("nextNavBtn");
    if (prevBtn) prevBtn.disabled = idx <= 0;
    if (nextBtn) nextBtn.disabled = idx === -1 || idx >= ids.length - 1;
}

// ステージを指定して開く共通関数
function selectStage(stageId) {
    clearInterval(sosInterval);
    controlBuzzerSound(false);
    lanternModeBtn.classList.remove("active");
    lanternScreen.style.display = "none";
    document.getElementById("craftWorkspace").style.display = "grid";

    loadStage(stageId);
    updateHeaderNav();
}

// モーダル内のカテゴリーボタンとカード一覧を描画
function renderStageModal() {
    const ids = getSortedStageIds();
    document.getElementById("stageProgressBadge").textContent = `クリア: ${clearedStages.length} / ${ids.length}問`;

    // カテゴリー一覧を自動収集
    const categories = ["すべて"];
    ids.forEach(id => {
        const cat = getStageCategory(STAGES[id]);
        if (!categories.includes(cat)) categories.push(cat);
    });

    stageFilterBar.innerHTML = categories.map(cat => `
        <button class="filter-chip ${selectedCategory === cat ? "active" : ""}" data-cat="${cat}">${cat}</button>
    `).join("");

    stageFilterBar.querySelectorAll(".filter-chip").forEach(btn => {
        btn.addEventListener("click", () => {
            selectedCategory = btn.dataset.cat;
            renderStageModal();
        });
    });

    // 絞り込み後のステージカード生成
    const filteredIds = ids.filter(id => {
        if (selectedCategory === "すべて") return true;
        return getStageCategory(STAGES[id]) === selectedCategory;
    });

    stageGrid.innerHTML = filteredIds.map(id => {
        const st = STAGES[id];
        const cat = getStageCategory(st);
        const isCleared = clearedStages.includes(id);
        const isCurrent = id === currentStageId;
        return `
            <button class="stage-card-btn ${isCurrent ? "current" : ""}" data-stage-id="${id}">
                <div class="stage-card-top">
                    <span class="stage-cat-tag">STAGE ${id}・${cat}</span>
                    <span class="stage-star-tag">${isCleared ? "★ クリア済" : "未クリア"}</span>
                </div>
                <div class="stage-card-title">${st.title}</div>
            </button>
        `;
    }).join("");

    stageGrid.querySelectorAll(".stage-card-btn").forEach(card => {
        card.addEventListener("click", () => {
            const targetId = Number(card.dataset.stageId);
            stageModal.style.display = "none";
            selectStage(targetId);
        });
    });
}

// ナビゲーション＆モーダル開閉イベント
document.getElementById("openStageModalBtn").addEventListener("click", () => {
    renderStageModal();
    stageModal.style.display = "flex";
});
document.getElementById("closeStageModalBtn").addEventListener("click", () => {
    stageModal.style.display = "none";
});
stageModal.addEventListener("click", (e) => {
    if (e.target === stageModal) stageModal.style.display = "none";
});

document.getElementById("prevStageBtn").addEventListener("click", () => {
    const ids = getSortedStageIds();
    const idx = ids.indexOf(currentStageId);
    if (idx > 0) selectStage(ids[idx - 1]);
});

document.getElementById("nextNavBtn").addEventListener("click", () => {
    const ids = getSortedStageIds();
    const idx = ids.indexOf(currentStageId);
    if (idx !== -1 && idx < ids.length - 1) selectStage(ids[idx + 1]);
});

// 非常用ライトモード切り替え
lanternModeBtn.addEventListener("click", () => {
    clearInterval(sosInterval);
    controlBuzzerSound(false);
    lanternModeBtn.classList.add("active");
    document.getElementById("craftWorkspace").style.display = "none";
    lanternScreen.style.display = "flex";
    lanternScreen.style.backgroundColor = "#ffffff";
    setActiveLanternBtn(modeWhiteBtn);
});

modeWhiteBtn.addEventListener("click", (e) => {
    clearInterval(sosInterval);
    lanternScreen.style.backgroundColor = "#ffffff";
    setActiveLanternBtn(e.target);
});

modeWarmBtn.addEventListener("click", (e) => {
    clearInterval(sosInterval);
    lanternScreen.style.backgroundColor = "#fef3c7";
    setActiveLanternBtn(e.target);
});

modeSosBtn.addEventListener("click", (e) => {
    clearInterval(sosInterval);
    setActiveLanternBtn(e.target);
    let on = true;
    sosInterval = setInterval(() => {
        lanternScreen.style.backgroundColor = on ? "#ffffff" : "#0f172a";
        on = !on;
    }, 350);
});

// 初期起動（ステージ1を表示）
selectStage(1);

function setActiveLanternBtn(activeBtn) {
    document.querySelectorAll(".l-btn").forEach(b => b.classList.remove("active"));
    activeBtn.classList.add("active");
}

// ▼ 仕組み図鑑モーダルの制御
const guideModal = document.getElementById("guideModal");
const guideMenu = document.getElementById("guideMenu");
const guideContent = document.getElementById("guideContent");

function renderGuideArticle(guideItem) {
    // 左メニューの選択状態を更新
    guideMenu.querySelectorAll(".guide-menu-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.guideId === guideItem.id);
    });

    // 右側に解説本文を描画
    const sectionsHtml = guideItem.sections.map(sec => `
        <div class="guide-section">
            <h4>${sec.heading}</h4>
            <p>${sec.text}</p>
        </div>
    `).join("");

    guideContent.innerHTML = `
        <span class="guide-badge">${guideItem.badge}</span>
        <h3>${guideItem.title}</h3>
        <p>${guideItem.summary}</p>
        ${sectionsHtml}
        <div class="guide-bosai-box">
            <h4>⛑️ 防災・実物工作ワンポイント</h4>
            <p>${guideItem.bosaiTip}</p>
        </div>
    `;
    guideContent.scrollTop = 0;
}

function openGuideModal(stageId) {
    if (typeof MECHANISM_GUIDES === "undefined") return;

    // 左側の目次ボタンを生成
    guideMenu.innerHTML = MECHANISM_GUIDES.map(item => `
        <button class="guide-menu-btn" data-guide-id="${item.id}">${item.menuLabel}</button>
    `).join("");

    guideMenu.querySelectorAll(".guide-menu-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const target = MECHANISM_GUIDES.find(g => g.id === btn.dataset.guideId);
            if (target) renderGuideArticle(target);
        });
    });

    // 現在のステージに対応する記事を探して表示（なければ最初の記事）
    const matched = MECHANISM_GUIDES.find(item => item.stageIds.includes(stageId)) || MECHANISM_GUIDES[0];
    renderGuideArticle(matched);

    guideModal.style.display = "flex";
}

document.getElementById("openGuideBtn").addEventListener("click", () => {
    openGuideModal(currentStageId);
});

document.getElementById("closeGuideBtn").addEventListener("click", () => {
    guideModal.style.display = "none";
});

// 背景の暗い部分をタップしても閉じられるようにする
guideModal.addEventListener("click", (e) => {
    if (e.target === guideModal) {
        guideModal.style.display = "none";
    }
});

// ▼ 段階ヒント＆学習ガイドの制御
let currentHintStep = 0;

const openHintBtn = document.getElementById("openHintBtn");
const hintDrawer = document.getElementById("hintDrawer");
const hintStepTitle = document.getElementById("hintStepTitle");
const hintStepText = document.getElementById("hintStepText");
const nextHintStepBtn = document.getElementById("nextHintStepBtn");
const closeHintBtn = document.getElementById("closeHintBtn");

function renderHintStep() {
    if (typeof STAGE_HINTS === "undefined") return;
    const steps = STAGE_HINTS[currentStageId] || ["このステージのヒントは準備中です。"];

    hintStepTitle.textContent = `学習ステップ ${currentHintStep + 1} / ${steps.length}`;
    hintStepText.textContent = steps[currentHintStep];

    if (currentHintStep < steps.length - 1) {
        nextHintStepBtn.style.display = "inline-block";
        nextHintStepBtn.textContent = currentHintStep === 0
            ? "つなぎ方の手順を見る ▶"
            : "仕上げ・確認を見る ▶";
    } else {
        nextHintStepBtn.style.display = "none";
    }
}

openHintBtn.addEventListener("click", () => {
    currentHintStep = 0;
    renderHintStep();
    hintDrawer.style.display = "flex";
});

nextHintStepBtn.addEventListener("click", () => {
    const steps = STAGE_HINTS[currentStageId] || [];
    if (currentHintStep < steps.length - 1) {
        currentHintStep++;
        renderHintStep();
    }
});

closeHintBtn.addEventListener("click", () => {
    hintDrawer.style.display = "none";
});

document.getElementById("resetProgressBtn").addEventListener("click", () => {
    if (confirm("すべてのステージの「★ クリア済」記録をリセットして未クリアに戻しますか？")) {
        clearedStages = [];
        localStorage.removeItem("manabi_led_cleared");
        updateHeaderNav();
        renderStageModal();
    }
});