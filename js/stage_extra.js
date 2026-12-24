// =========================================
// STAGE 21〜：災害時に使える身近なモノ活用編
// =========================================
Object.assign(STAGES, {
    21: {
        tabLabel: "サバイバル1：食塩水＆炭電池ライト",
        subtitle: "STAGE 21 / 電池ゼロでも発電！身近な材料で緊急電源",
        title: "食塩水とアルミ・炭で作る緊急電池ライト",
        parts: [
            "紙コップ ＋ 水 ＋ 食塩（大さじ1杯）",
            "キッチン用アルミホイル（15cm角） × 1枚",
            "備長炭（またはバーベキュー用の木炭） × 1本",
            "ティッシュペーパー（またはキッチンペーパー） × 1枚",
            "LED（発光ダイオード） × 1個"
        ],
        howto: "電池が1本もない停電時の切り札！食塩水を染み込ませたティッシュを巻いた『備長炭（＋極）』と、その外側に巻いた『アルミホイル（－極）』で発電します。2個直列につないでLEDを光らせよう！",
        pins: [
            { id: "cell1_neg", x: 110, y: 120, label: "電池①アルミ(－)", color: "#3b82f6" },
            { id: "cell1_pos", x: 110, y: 280, label: "電池①備長炭(＋)", color: "#ef4444" },
            { id: "cell2_neg", x: 260, y: 120, label: "電池②アルミ(－)", color: "#3b82f6" },
            { id: "cell2_pos", x: 260, y: 280, label: "電池②備長炭(＋)", color: "#ef4444" },
            { id: "led_pos",   x: 420, y: 150, label: "LED 長い足(＋)", color: "#ef4444" },
            { id: "led_neg",   x: 420, y: 270, label: "LED 短い足(－)", color: "#3b82f6" }
        ],
        drawParts: (isLit) => `
            <!-- 手作り炭電池 ① -->
            <rect x="75" y="175" width="70" height="75" rx="8" fill="#cbd5e1" stroke="#64748b" stroke-width="3"/>
            <rect x="92" y="183" width="36" height="59" rx="4" fill="#1e293b"/>
            <text x="110" y="216" text-anchor="middle" font-size="11" font-weight="bold" fill="#ffffff">炭電池①</text>
            <text x="110" y="335" text-anchor="middle" font-size="11" fill="#475569">食塩水＋炭＋アルミ</text>

            <!-- 手作り炭電池 ② -->
            <rect x="225" y="175" width="70" height="75" rx="8" fill="#cbd5e1" stroke="#64748b" stroke-width="3"/>
            <rect x="242" y="183" width="36" height="59" rx="4" fill="#1e293b"/>
            <text x="260" y="216" text-anchor="middle" font-size="11" font-weight="bold" fill="#ffffff">炭電池②</text>
            <text x="260" y="335" text-anchor="middle" font-size="11" fill="#475569">食塩水＋炭＋アルミ</text>

            <!-- LED発光エフェクト -->
            ${isLit ? `<circle cx="515" cy="210" r="85" fill="url(#ledGlow)"/>` : ""}
            <path d="M 490 230 L 490 190 A 25 25 0 0 1 540 190 L 540 230 Z"
                  fill="${isLit ? "#fef08a" : "#ffffff"}"
                  stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="4"/>
            <rect x="485" y="230" width="60" height="10" rx="3" fill="#94a3b8"/>
            <text x="515" y="265" text-anchor="middle" font-size="14" font-weight="bold" fill="#334155">LED</text>
        `,
        checkCircuit: (wires) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));

            // 1個だけでつないだ場合（電圧不足：約0.8V〜1VでLEDが光らない）
            const singleCell1 = (hasWire("cell1_pos", "led_pos") && hasWire("cell1_neg", "led_neg")) && wires.length === 2;
            const singleCell2 = (hasWire("cell2_pos", "led_pos") && hasWire("cell2_neg", "led_neg")) && wires.length === 2;
            if (singleCell1 || singleCell2) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔋",
                    msg: "おしい！炭電池1個だと約1Vしか出ないためLEDは光りません。電池①と電池②を『直列（＋と－）』につないでパワーを2倍にしよう！"
                };
            }

            // パターンA：電池①(－) → LED(－)、電池①(＋) → 電池②(－)、電池②(＋) → LED(＋)
            const seriesA = hasWire("cell1_neg", "led_neg") && hasWire("cell1_pos", "cell2_neg") && hasWire("cell2_pos", "led_pos");
            // パターンB：電池②(－) → LED(－)、電池②(＋) → 電池①(－)、電池①(＋) → LED(＋)
            const seriesB = hasWire("cell2_neg", "led_neg") && hasWire("cell2_pos", "cell1_neg") && hasWire("cell1_pos", "led_pos");

            if (seriesA || seriesB) {
                return {
                    lit: true,
                    type: "success",
                    icon: "🎉",
                    msg: "大成功！食塩水とアルミ・炭の化学反応（空気マグネシウム/アルミ電池の原理）でLEDが点灯しました！乾電池がなくても明かりを作れるサバイバル知識です。"
                };
            }

            // 逆接チェック
            if (hasWire("cell1_pos", "led_neg") || hasWire("cell2_pos", "led_neg") || hasWire("cell1_neg", "led_pos") || hasWire("cell2_neg", "led_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚠️",
                    msg: "LEDの向き（＋と－）が逆になっている線があります！備長炭が『＋』、アルミホイルが『－』です。"
                };
            }

            return {
                lit: false,
                type: "normal",
                icon: "💡",
                msg: "2個の炭電池を直列（①の＋と②の－など）につないでから、残りの＋と－をLEDにつないでみよう！"
            };
        }
    },
    22: {
        tabLabel: "サバイバル2：アルミ＆10円玉スイッチ灯",
        subtitle: "STAGE 22 / リード線・スイッチ不要！台所と財布の金属で代用",
        title: "アルミホイル導線＆10円玉スイッチ非常灯",
        parts: [
            "ボタン電池（CR2032・3V） × 1個",
            "LED（発光ダイオード） × 1個",
            "キッチン用アルミホイル（細長く折ったもの） × 2本",
            "10円玉（またはゼムクリップ・スプーン） × 1枚",
            "セロハンテープ・厚紙"
        ],
        howto: "リード線やスイッチがなくても大丈夫！細長く折った『アルミホイル』は電気を通す導線になり、指で押さえる『10円玉』は立派なスイッチになります。つないだ後、10円玉スイッチをタップしてONにしてみよう！",
        pins: [
            { id: "bat_pos", x: 145, y: 120, label: "電池 ＋ (3V)", color: "#ef4444" },
            { id: "bat_neg", x: 145, y: 280, label: "電池 － (GND)", color: "#3b82f6" },
            { id: "coin_in", x: 300, y: 120, label: "10円玉 左端", color: "#f59e0b" },
            { id: "coin_out",x: 300, y: 280, label: "10円玉 右端", color: "#f59e0b" },
            { id: "led_pos", x: 455, y: 120, label: "LED 長い足(＋)", color: "#ef4444" },
            { id: "led_neg", x: 455, y: 280, label: "LED 短い足(－)", color: "#3b82f6" }
        ],
        drawParts: (isLit, swOn) => `
            <!-- ボタン電池 -->
            <circle cx="80" cy="210" r="46" fill="#cbd5e1" stroke="#64748b" stroke-width="3"/>
            <text x="80" y="206" text-anchor="middle" font-size="13" font-weight="bold" fill="#334155">CR2032</text>
            <text x="80" y="224" text-anchor="middle" font-size="11" fill="#475569">3V電池</text>

            <!-- 10円玉スイッチ（タップでON/OFF） -->
            <g id="interactiveSwitch" style="cursor: pointer;">
                <rect x="240" y="170" width="120" height="80" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3"/>
                <circle cx="300" cy="205" r="24" fill="${swOn ? "#d97706" : "#fde68a"}" stroke="#b45309" stroke-width="3"/>
                <text x="300" y="210" text-anchor="middle" font-size="13" font-weight="bold" fill="${swOn ? "#ffffff" : "#92400e"}">10円玉</text>
                <text x="300" y="242" text-anchor="middle" font-size="11" font-weight="bold" fill="#b45309">
                    ${swOn ? "👆 押さえ中（ON）" : "👆 タップで押す（OFF）"}
                </text>
            </g>

            <!-- LED -->
            ${isLit ? `<circle cx="530" cy="210" r="75" fill="url(#ledGlow)"/>` : ""}
            <path d="M 508 230 L 508 195 A 22 22 0 0 1 552 195 L 552 230 Z"
                  fill="${isLit ? "#fef08a" : "#ffffff"}"
                  stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="4"/>
            <rect x="504" y="230" width="52" height="9" rx="3" fill="#94a3b8"/>
            <text x="530" y="262" text-anchor="middle" font-size="13" font-weight="bold" fill="#334155">LED</text>
        `,
        checkCircuit: (wires, swOn) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));

            const viaCoin = (hasWire("bat_pos", "coin_in") && hasWire("coin_out", "led_pos")) ||
                            (hasWire("bat_pos", "coin_out") && hasWire("coin_in", "led_pos"));
            const negOk = hasWire("bat_neg", "led_neg");

            if (viaCoin && negOk) {
                if (!swOn) {
                    return {
                        lit: false,
                        type: "normal",
                        icon: "🪙",
                        msg: "配線は完璧です！ボード中央の『10円玉』をタップして指で押さえると電気が通って光ります！"
                    };
                }
                return {
                    lit: true,
                    type: "success",
                    icon: "🎉",
                    msg: "大成功！アルミホイルと10円玉だけでスイッチ付きライトが完成しました！必要な時だけ点灯できるので電池を節約できます。"
                };
            }

            if (hasWire("bat_pos", "led_pos") && negOk) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚠️",
                    msg: "電池とLEDを直接つなぐと『10円玉スイッチ』が効きません！途中に10円玉を挟んでみよう。"
                };
            }

            return {
                lit: false,
                type: "normal",
                icon: "💡",
                msg: "『電池＋』→『10円玉』→『LED＋』の順につなぎ、『電池－』と『LED－』をつないでみよう！"
            };
        }
    },
    23: {
        tabLabel: "サバイバル3：単3＋単4ミックス灯",
        subtitle: "STAGE 23 / 電池のサイズがバラバラでも大丈夫！1.5V＋1.5V＝3V",
        title: "サイズ不揃い救出！単3＋単4ミックス直列ライト",
        parts: [
            "単3乾電池（1.5V） × 1本",
            "単4乾電池（1.5V） × 1本",
            "アルミホイル（単4電池の隙間埋め・導線用）",
            "LED（発光ダイオード） × 1個",
            "セロハンテープ"
        ],
        howto: "『単3電池が1本、単4電池が1本しかない！』という避難所あるあるのピンチ。実は単3も単4も電圧は同じ1.5V！アルミホイルを丸めて単4の隙間を埋めれば、直列につないで3Vの明るいライトが作れます。",
        pins: [
            { id: "aa_pos",  x: 110, y: 120, label: "単3 ＋ (1.5V)", color: "#ef4444" },
            { id: "aa_neg",  x: 110, y: 280, label: "単3 －", color: "#3b82f6" },
            { id: "aaa_pos", x: 265, y: 120, label: "単4 ＋ (1.5V)", color: "#ef4444" },
            { id: "aaa_neg", x: 265, y: 280, label: "単4 －", color: "#3b82f6" },
            { id: "led_pos", x: 430, y: 120, label: "LED 長い足(＋)", color: "#ef4444" },
            { id: "led_neg", x: 430, y: 280, label: "LED 短い足(－)", color: "#3b82f6" }
        ],
        drawParts: (isLit) => `
            <!-- 単3乾電池（太め） -->
            <rect x="85" y="172" width="50" height="80" rx="6" fill="#1e293b" stroke="#475569" stroke-width="3"/>
            <rect x="100" y="164" width="20" height="8" rx="2" fill="#94a3b8"/>
            <text x="110" y="210" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffffff">単3</text>
            <text x="110" y="228" text-anchor="middle" font-size="11" fill="#fbbf24">1.5V</text>

            <!-- 単4乾電池（細め＋アルミスペーサー） -->
            <rect x="247" y="182" width="36" height="68" rx="5" fill="#0f766e" stroke="#115e59" stroke-width="3"/>
            <rect x="257" y="175" width="16" height="7" rx="2" fill="#94a3b8"/>
            <rect x="247" y="164" width="36" height="10" rx="2" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
            <text x="265" y="215" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">単4</text>
            <text x="265" y="232" text-anchor="middle" font-size="10" fill="#fde047">1.5V</text>
            <text x="265" y="335" text-anchor="middle" font-size="10.5" fill="#475569">アルミ球で長さ調整</text>

            <!-- LED -->
            ${isLit ? `<circle cx="515" cy="210" r="80" fill="url(#ledGlow)"/>` : ""}
            <path d="M 492 230 L 492 193 A 23 23 0 0 1 538 193 L 538 230 Z"
                  fill="${isLit ? "#fef08a" : "#ffffff"}"
                  stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="4"/>
            <rect x="488" y="230" width="54" height="9" rx="3" fill="#94a3b8"/>
            <text x="515" y="264" text-anchor="middle" font-size="14" font-weight="bold" fill="#334155">LED</text>
        `,
        checkCircuit: (wires) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));

            const singleAA  = hasWire("aa_pos", "led_pos") && hasWire("aa_neg", "led_neg") && wires.length === 2;
            const singleAAA = hasWire("aaa_pos", "led_pos") && hasWire("aaa_neg", "led_neg") && wires.length === 2;
            if (singleAA || singleAAA) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔋",
                    msg: "1本（1.5V）だけでは電圧が足りずLEDは光りません！単3と単4を『直列（＋と－）』につないで3Vにしよう！"
                };
            }

            const seriesA = hasWire("aa_neg", "led_neg") && hasWire("aa_pos", "aaa_neg") && hasWire("aaa_pos", "led_pos");
            const seriesB = hasWire("aaa_neg", "led_neg") && hasWire("aaa_pos", "aa_neg") && hasWire("aa_pos", "led_pos");

            if (seriesA || seriesB) {
                return {
                    lit: true,
                    type: "success",
                    icon: "🎉",
                    msg: "大成功！単3と単4のミックス直列で3Vになりピカッと点灯しました！電池の大きさが違っても電圧は同じ1.5Vなので合体できます。"
                };
            }

            if (hasWire("aa_pos", "aaa_pos") || hasWire("aa_neg", "aaa_neg")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚠️",
                    msg: "＋同士・－同士をつなぐ『並列』だと1.5Vのままです！＋と－をつなぐ『直列』にして電圧を2倍にしよう。"
                };
            }

            return {
                lit: false,
                type: "normal",
                icon: "💡",
                msg: "単3と単4を直列（＋と－）につないでから、残りの＋と－をLEDにつないでみよう！"
            };
        }
    },
    24: {
        tabLabel: "サバイバル4：使いかけ電池3本ブースター",
        subtitle: "STAGE 24 / 弱った電池（約1.0V）を3本直列で3V復活！",
        title: "弱った使いかけ電池を復活！3本ブースターランタン",
        parts: [
            "使いかけの乾電池（約1.0Vに低下） × 3本",
            "LED（発光ダイオード） × 1個",
            "輪ゴム・アルミホイル（電池の固定と導線用）"
        ],
        howto: "懐中電灯がつかなくなった『使いかけの古い電池』でも、実は約1.0Vの電気が残っています。2本直列では2.0Vで暗くても、3本直列につなげば約3.0Vになり、残った電力を最後まで絞り出して明るく光らせられます！",
        pins: [
            { id: "b1_pos",  x: 90,  y: 120, label: "電池① ＋(1V)", color: "#ef4444" },
            { id: "b1_neg",  x: 90,  y: 280, label: "電池① －", color: "#3b82f6" },
            { id: "b2_pos",  x: 210, y: 120, label: "電池② ＋(1V)", color: "#ef4444" },
            { id: "b2_neg",  x: 210, y: 280, label: "電池② －", color: "#3b82f6" },
            { id: "b3_pos",  x: 330, y: 120, label: "電池③ ＋(1V)", color: "#ef4444" },
            { id: "b3_neg",  x: 330, y: 280, label: "電池③ －", color: "#3b82f6" },
            { id: "led_pos", x: 465, y: 120, label: "LED 長い足(＋)", color: "#ef4444" },
            { id: "led_neg", x: 465, y: 280, label: "LED 短い足(－)", color: "#3b82f6" }
        ],
        drawParts: (isLit) => `
            <!-- 弱った電池① -->
            <rect x="68" y="175" width="44" height="75" rx="5" fill="#475569" stroke="#334155" stroke-width="2.5"/>
            <rect x="81" y="168" width="18" height="7" rx="2" fill="#94a3b8"/>
            <text x="90" y="210" text-anchor="middle" font-size="11" font-weight="bold" fill="#ffffff">古い①</text>
            <text x="90" y="227" text-anchor="middle" font-size="10" fill="#fde047">約1.0V</text>

            <!-- 弱った電池② -->
            <rect x="188" y="175" width="44" height="75" rx="5" fill="#475569" stroke="#334155" stroke-width="2.5"/>
            <rect x="201" y="168" width="18" height="7" rx="2" fill="#94a3b8"/>
            <text x="210" y="210" text-anchor="middle" font-size="11" font-weight="bold" fill="#ffffff">古い②</text>
            <text x="210" y="227" text-anchor="middle" font-size="10" fill="#fde047">約1.0V</text>

            <!-- 弱った電池③ -->
            <rect x="308" y="175" width="44" height="75" rx="5" fill="#475569" stroke="#334155" stroke-width="2.5"/>
            <rect x="321" y="168" width="18" height="7" rx="2" fill="#94a3b8"/>
            <text x="330" y="210" text-anchor="middle" font-size="11" font-weight="bold" fill="#ffffff">古い③</text>
            <text x="330" y="227" text-anchor="middle" font-size="10" fill="#fde047">約1.0V</text>

            <!-- LED -->
            ${isLit ? `<circle cx="540" cy="210" r="75" fill="url(#ledGlow)"/>` : ""}
            <path d="M 518 230 L 518 195 A 22 22 0 0 1 562 195 L 562 230 Z"
                  fill="${isLit ? "#fef08a" : "#ffffff"}"
                  stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="4"/>
            <rect x="514" y="230" width="52" height="9" rx="3" fill="#94a3b8"/>
            <text x="540" y="262" text-anchor="middle" font-size="13" font-weight="bold" fill="#334155">LED</text>
        `,
        checkCircuit: (wires) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));

            const fullSeries = hasWire("b1_neg", "led_neg") &&
                               hasWire("b1_pos", "b2_neg") &&
                               hasWire("b2_pos", "b3_neg") &&
                               hasWire("b3_pos", "led_pos");

            const twoOnly = hasWire("b1_neg", "led_neg") && hasWire("b1_pos", "b2_neg") && hasWire("b2_pos", "led_pos") && wires.length === 3;
            if (twoOnly) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🪫",
                    msg: "2本だけだと約2.0Vしか出ず、弱った電池では光りません！もう1本（電池③）も直列に追加して約3.0Vにブーストしよう！"
                };
            }

            if (fullSeries) {
                return {
                    lit: true,
                    type: "success",
                    icon: "🎉",
                    msg: "大成功！弱った電池3本を直列にして約3.0Vを作り出し、見事LEDが復活しました！リモコンや時計の使いかけ電池も災害時の貴重な電源になります。"
                };
            }

            return {
                lit: false,
                type: "normal",
                icon: "💡",
                msg: "『電池①＋→電池②－』『電池②＋→電池③－』と3本を1列につなぎ、端の『電池①－』と『電池③＋』をLEDにつなごう！"
            };
        }
    },
    25: {
        isInfoOnly: true, // ← 図解＆解説専用ステージの目印！
        tabLabel: "番外編1：ろうそくの消えない工夫",
        subtitle: "STAGE 25（番外編） / 電気ゼロの停電時に明かりを守る知恵",
        title: "【番外編】ろうそくが風で消えない工夫＆長持ち術",
        parts: [
            "ろうそく（太めのものが倒れにくくおすすめ）",
            "背の高い耐熱グラス（または空き瓶・アルミホイル）",
            "小皿・金属トレイ（ロウ受け＆転倒防止用）",
            "ハサミ（芯の長さを5〜7mmに調整するため）"
        ],
        howto: "裸のろうそくは少しの風でも消えてしまい、倒れると火事の原因になります。背の高いグラスやアルミホイルで『上下に空気の通り道』を作りながら囲うことで、風を防ぎつつ安全に長持ちさせることができます！",
        pins: [],
        drawParts: () => `
            <!-- タイトル帯 -->
            <rect x="20" y="16" width="560" height="36" rx="8" fill="#0f294a"/>
            <text x="300" y="39" text-anchor="middle" font-size="14" font-weight="bold" fill="#ffffff">🕯️ ろうそくの炎を消さずに安全に使う3つのポイント</text>

            <!-- 左：NG例（裸のろうそく） -->
            <rect x="25" y="68" width="255" height="260" rx="12" fill="#fef2f2" stroke="#ef4444" stroke-width="2.5"/>
            <text x="152" y="94" text-anchor="middle" font-size="13" font-weight="bold" fill="#dc2626">❌ そのまま立てる（危険・消えやすい）</text>
            <!-- 風の矢印 -->
            <path d="M 45 145 Q 75 135 105 145" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
            <path d="M 45 162 Q 75 152 105 162" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
            <text x="72" y="130" text-anchor="middle" font-size="11" font-weight="bold" fill="#0284c7">すきま風</text>
            <!-- 傾いた炎とろうそく -->
            <ellipse cx="145" cy="155" rx="14" ry="7" transform="rotate(-25 145 155)" fill="#fbbf24"/>
            <rect x="142" y="168" width="22" height="95" rx="3" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
            <ellipse cx="153" cy="266" rx="35" ry="6" fill="#cbd5e1"/>
            <text x="152" y="294" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#991b1b">・少しの風ですぐ消える</text>
            <text x="152" y="313" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#991b1b">・揺れで倒れると火災の原因に！</text>

            <!-- 右：OK例（グラス・アルミ風よけ） -->
            <rect x="305" y="68" width="270" height="260" rx="12" fill="#f0fdf4" stroke="#22c55e" stroke-width="2.5"/>
            <text x="440" y="94" text-anchor="middle" font-size="13" font-weight="bold" fill="#15803d">⭕ グラス・アルミ囲い（安全・長持ち）</text>
            <!-- 耐熱グラスの枠 -->
            <rect x="395" y="122" width="90" height="145" rx="6" fill="#e0f2fe" fill-opacity="0.45" stroke="#0284c7" stroke-width="3"/>
            <!-- 空気の流れ矢印（上から入って上昇） -->
            <path d="M 412 110 L 412 185" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-dasharray="4 3"/>
            <path d="M 468 185 L 468 110" fill="none" stroke="#f97316" stroke-width="2" stroke-dasharray="4 3"/>
            <text x="362" y="150" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0369a1">新鮮な空気</text>
            <text x="522" y="150" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#c2410c">暖かい空気</text>
            <!-- まっすぐな炎と短い芯 -->
            <path d="M 440 162 Q 450 178 440 188 Q 430 178 440 162 Z" fill="#f59e0b"/>
            <path d="M 440 168 Q 445 178 440 186 Q 435 178 440 168 Z" fill="#fef08a"/>
            <line x1="440" y1="188" x2="440" y2="195" stroke="#1e293b" stroke-width="2.5"/>
            <!-- ろうそく本体 -->
            <rect x="427" y="195" width="26" height="68" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
            <text x="440" y="286" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#166534">・風を防ぎつつ酸素が循環！</text>
            <text x="440" y="305" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#166534">・芯を5〜7mmに切ると長持ち</text>
            <text x="440" y="322" text-anchor="middle" font-size="11" fill="#15803d">※アルミホイルで作る場合は上下に隙間を空ける</text>

            <!-- 下部ワンポイントバー -->
            <rect x="25" y="342" width="550" height="60" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>
            <text x="300" y="366" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#92400e">💡 裏ワザ：グラスの内側にアルミホイルを半分貼ると「反射板」になり明るさ2倍！</text>
            <text x="300" y="388" text-anchor="middle" font-size="11.5" fill="#78350f">※燃えやすい物の近くや、寝るとき・その場を離れるときは必ず消火しましょう。</text>
        `
    },
    26: {
        isInfoOnly: true,
        tabLabel: "番外編2：火おこしと安全ルール",
        subtitle: "STAGE 26（番外編） / 火災・一酸化炭素中毒を防ぐ正しい着火知識",
        title: "【番外編】火おこしの基本手順と命を守る安全ルール",
        parts: [
            "マッチ・ライター（またはファイヤースターター）",
            "火口（ほくち）：ほぐしたティッシュ・細かく割いた牛乳パック・松ぼっくり",
            "着火剤（またはワセリンを塗ったコットン・ポテチなど油分のあるもの）",
            "水入りバケツ・消火用の砂・濡れタオル（着火前に必ず用意！）"
        ],
        howto: "火おこしは『いきなり太い木に火をつけようとしない』のが鉄則です！燃えやすい『火口（ほくち）』から少しずつ炎を大きく育てましょう。また、災害時は火災や一酸化炭素中毒を防ぐ『安全ルール』が何より重要です。",
        pins: [],
        drawParts: () => `
            <!-- タイトル帯 -->
            <rect x="20" y="16" width="560" height="36" rx="8" fill="#0f294a"/>
            <text x="300" y="39" text-anchor="middle" font-size="14" font-weight="bold" fill="#ffffff">🔥 失敗しない火おこし3ステップ ＆ 命を守る安全ルール</text>

            <!-- 上段：火おこし3ステップ -->
            <!-- STEP 1 -->
            <rect x="25" y="64" width="170" height="150" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>
            <text x="110" y="86" text-anchor="middle" font-size="12" font-weight="bold" fill="#b45309">STEP 1：火口（ほくち）</text>
            <circle cx="110" cy="132" r="24" fill="#fef3c7" stroke="#d97706" stroke-width="2" stroke-dasharray="3 2"/>
            <path d="M 110 112 Q 118 125 110 135 Q 102 125 110 112 Z" fill="#f97316"/>
            <text x="110" y="175" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e293b">ティッシュ・牛乳パック</text>
            <text x="110" y="192" text-anchor="middle" font-size="10.5" fill="#475569">細かくほぐして空気を</text>
            <text x="110" y="206" text-anchor="middle" font-size="10.5" fill="#475569">含ませてから着火！</text>

            <!-- 矢印1 -->
            <text x="205" y="142" text-anchor="middle" font-size="18" font-weight="bold" fill="#f97316">▶</text>

            <!-- STEP 2 -->
            <rect x="215" y="64" width="170" height="150" rx="10" fill="#fff7ed" stroke="#f97316" stroke-width="2"/>
            <text x="300" y="86" text-anchor="middle" font-size="12" font-weight="bold" fill="#c2410c">STEP 2：細い小枝へ</text>
            <line x1="280" y1="150" x2="315" y2="115" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
            <line x1="320" y1="150" x2="285" y2="115" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
            <path d="M 300 105 Q 312 122 300 138 Q 288 122 300 105 Z" fill="#f97316"/>
            <text x="300" y="175" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e293b">割り箸より細い枯れ枝</text>
            <text x="300" y="192" text-anchor="middle" font-size="10.5" fill="#475569">炎をふさがず上から</text>
            <text x="300" y="206" text-anchor="middle" font-size="10.5" fill="#475569">少しずつ追加する</text>

            <!-- 矢印2 -->
            <text x="395" y="142" text-anchor="middle" font-size="18" font-weight="bold" fill="#f97316">▶</text>

            <!-- STEP 3 -->
            <rect x="405" y="64" width="170" height="150" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="2"/>
            <text x="490" y="86" text-anchor="middle" font-size="12" font-weight="bold" fill="#b91c1c">STEP 3：中枝・太い薪</text>
            <line x1="460" y1="152" x2="515" y2="112" stroke="#451a03" stroke-width="7" stroke-linecap="round"/>
            <line x1="520" y1="152" x2="465" y2="112" stroke="#451a03" stroke-width="7" stroke-linecap="round"/>
            <path d="M 490 96 Q 508 118 490 142 Q 472 118 490 96 Z" fill="#ef4444"/>
            <path d="M 490 110 Q 500 124 490 138 Q 480 124 490 110 Z" fill="#fde047"/>
            <text x="490" y="175" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e293b">親指〜手首サイズの薪</text>
            <text x="490" y="192" text-anchor="middle" font-size="10.5" fill="#475569">火力が安定してから</text>
            <text x="490" y="206" text-anchor="middle" font-size="10.5" fill="#475569">太い木を足して維持！</text>

            <!-- 下段：絶対安全ルール3箇条 -->
            <rect x="25" y="228" width="550" height="176" rx="12" fill="#fef2f2" stroke="#dc2626" stroke-width="2.5"/>
            <text x="300" y="254" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#b91c1c">🚨 災害時に火を使うときの「絶対安全ルール 3箇条」</text>

            <rect x="40" y="266" width="520" height="38" rx="6" fill="#ffffff" stroke="#fca5a5" stroke-width="1.5"/>
            <text x="52" y="290" font-size="12" font-weight="bold" fill="#991b1b">① 地震直後・ガス臭い時は絶対に着火しない！（ガス漏れ爆発の危険）</text>

            <rect x="40" y="311" width="520" height="38" rx="6" fill="#ffffff" stroke="#fca5a5" stroke-width="1.5"/>
            <text x="52" y="335" font-size="12" font-weight="bold" fill="#991b1b">② 屋内・車内・テント内でのたき火は厳禁！（一酸化炭素中毒で命を落とす）</text>

            <rect x="40" y="356" width="520" height="38" rx="6" fill="#ffffff" stroke="#fca5a5" stroke-width="1.5"/>
            <text x="52" y="380" font-size="12" font-weight="bold" fill="#991b1b">③ 火をつける前に必ず『水入りバケツ』を横に置き、風下を空ける！</text>
        `
    },
    27: {
        isInfoOnly: true,
        tabLabel: "番外編3：身近な枝のたき火術",
        subtitle: "STAGE 27（番外編） / 落ち枝の選び方・組み方・地面を守る安全工夫",
        title: "【番外編】身近な木材・枝で安全にたき火をする方法",
        parts: [
            "乾いた落ち枝（小枝・中枝・太い枝の3サイズ）",
            "石（風よけ＆延焼防止の囲い用）",
            "アルミホイル（数枚重ね）・金属トレイ・空き缶（地面保護用）",
            "水入りバケツ・火ばさみ（または長めの木の枝）"
        ],
        howto: "公園や庭の落ち枝でたき火をするときは、①『乾いた枝を選ぶこと』、②『下から空気が流れるように立体的に組むこと』、③『地面を直接焦がさない・燃え広げない工夫』の3つがポイントです！",
        pins: [],
        drawParts: () => `
            <!-- タイトル帯 -->
            <rect x="20" y="14" width="560" height="34" rx="8" fill="#0f294a"/>
            <text x="300" y="36" text-anchor="middle" font-size="14" font-weight="bold" fill="#ffffff">🪵 身近な木材・落ち枝で安全にたき火をする3つの極意</text>

            <!-- 左上：枝の選び方 -->
            <rect x="25" y="58" width="265" height="152" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
            <text x="157" y="80" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#0f294a">① よく燃える「乾いた枝」の見分け方</text>

            <!-- NG枝 -->
            <rect x="36" y="90" width="243" height="48" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
            <text x="45" y="109" font-size="11" font-weight="bold" fill="#b91c1c">❌ 地面に埋まった枝（湿気・煙だらけ）</text>
            <text x="45" y="127" font-size="9.5" fill="#7f1d1d">曲げると「グニャッ」としなり、折れない枝はNG</text>

            <!-- OK枝 -->
            <rect x="36" y="146" width="243" height="52" rx="6" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
            <text x="45" y="165" font-size="11" font-weight="bold" fill="#15803d">⭕ 木の枝に引っかかった枯れ枝（乾燥）</text>
            <text x="45" y="183" font-size="9.5" fill="#14532d">手で折ったとき「パキッ！」と乾いた音がする枝が◎</text>

            <!-- 右上：ティピー型（円すい組み）イラスト -->
            <rect x="305" y="58" width="270" height="152" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>
            <text x="440" y="80" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#92400e">② 煙が少ない「ティピー型（円すい）」組み</text>

            <!-- 薪の円すいイラスト -->
            <line x1="395" y1="178" x2="440" y2="106" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
            <line x1="485" y1="178" x2="440" y2="106" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
            <line x1="415" y1="178" x2="440" y2="112" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>
            <line x1="465" y1="178" x2="440" y2="112" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>
            <!-- 中の炎 -->
            <path d="M 440 128 Q 454 149 440 171 Q 426 149 440 128 Z" fill="#f97316"/>
            <path d="M 440 141 Q 448 155 440 169 Q 432 155 440 141 Z" fill="#fef08a"/>
            <!-- 空気の流れ矢印 -->
            <path d="M 355 171 L 392 171" fill="none" stroke="#0284c7" stroke-width="2.5"/>
            <path d="M 525 171 L 488 171" fill="none" stroke="#0284c7" stroke-width="2.5"/>
            <text x="355" y="159" text-anchor="middle" font-size="10" font-weight="bold" fill="#0369a1">空気IN</text>
            <text x="525" y="159" text-anchor="middle" font-size="10" font-weight="bold" fill="#0369a1">空気IN</text>
            <text x="440" y="199" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#78350f">真ん中に火口を置き、外側に枝を立てかける！</text>

            <!-- 下段：地面の保護と安全たき火ベース -->
            <rect x="25" y="220" width="550" height="188" rx="12" fill="#f0f9ff" stroke="#0284c7" stroke-width="2.5"/>
            <text x="300" y="243" text-anchor="middle" font-size="13" font-weight="bold" fill="#0369a1">③ 直火（じかび）はNG！地面と周囲を守る「即席たき火台」の作り方</text>

            <!-- 地面・アルミ・石の断面図 -->
            <rect x="65" y="314" width="470" height="14" rx="3" fill="#94a3b8"/>
            <text x="300" y="325" text-anchor="middle" font-size="10" font-weight="bold" fill="#ffffff">地面（コンクリート・土・芝生を熱から守る）</text>
            <!-- アルミホイル層 -->
            <rect x="140" y="304" width="320" height="9" rx="2" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
            <!-- 石の囲い -->
            <ellipse cx="145" cy="294" rx="24" ry="14" fill="#64748b"/>
            <ellipse cx="455" cy="294" rx="24" ry="14" fill="#64748b"/>
            <!-- 中の火 -->
            <path d="M 300 256 Q 316 278 300 300 Q 284 278 300 256 Z" fill="#ef4444"/>
            <path d="M 300 268 Q 308 282 300 298 Q 292 282 300 268 Z" fill="#fde047"/>

            <!-- 3行に分けて枠内にスッキリ収めた解説文 -->
            <text x="300" y="348" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f294a">・アルミホイルを3〜4枚重ねて敷く（または金属トレイ）と熱と灰をガード！</text>
            <text x="300" y="368" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f294a">・周りを『石』で囲むと風よけになり、火の粉が飛び散るのを防げます</text>
            <text x="300" y="388" text-anchor="middle" font-size="11" font-weight="bold" fill="#b91c1c">※川原の濡れた石は熱で破裂する危険があるため、乾いた石を使おう！</text>
        `
    },
    28: {
        tabLabel: "サバイバル5：ペットボトル広範囲ランタン",
        subtitle: "STAGE 28 / 水の乱反射＋並列2灯で部屋全体を明るく照らす！",
        title: "ペットボトルランタン＆広範囲2灯照明",
        parts: [
            "水を入れたペットボトル（500ml） × 1本",
            "白色LED × 2個（抵抗 47Ω〜100Ω 付き）",
            "単3乾電池 × 2本（直列3V）",
            "輪ゴム・アルミホイル（ボトルの底に敷く反射板）"
        ],
        howto: "LEDの光はまっすぐ進むため、1点だけしか照らせません。しかし、水を入れたペットボトルの下から照らすと光が四方八方に乱反射して部屋全体が明るくなります！2個のLEDを『並列』につないで最強のランタンを作ろう！",
        pins: [
            { id: "bat_pos",  x: 110, y: 120, label: "3V電池 ＋", color: "#ef4444" },
            { id: "bat_neg",  x: 110, y: 280, label: "3V電池 －", color: "#3b82f6" },
            { id: "led1_pos", x: 265, y: 120, label: "LED① ＋", color: "#ef4444" },
            { id: "led1_neg", x: 265, y: 280, label: "LED① －", color: "#3b82f6" },
            { id: "led2_pos", x: 395, y: 120, label: "LED② ＋", color: "#ef4444" },
            { id: "led2_neg", x: 395, y: 280, label: "LED② －", color: "#3b82f6" }
        ],
        drawParts: (isLit) => `
            <!-- 3V電池パック -->
            <rect x="75" y="168" width="70" height="84" rx="8" fill="#1e293b" stroke="#475569" stroke-width="3"/>
            <text x="110" y="206" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffffff">単3×2本</text>
            <text x="110" y="226" text-anchor="middle" font-size="12" font-weight="bold" fill="#fbbf24">3.0V電源</text>

            <!-- ペットボトルランタンの大きな光（点灯時） -->
            ${isLit ? `<ellipse cx="505" cy="200" rx="88" ry="125" fill="url(#ledGlow)"/>` : ""}

            <!-- ペットボトル本体（右端） -->
            <rect x="488" y="88" width="34" height="20" rx="3" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
            <path d="M 488 108 L 465 138 L 465 280 Q 465 292 477 292 L 533 292 Q 545 292 545 280 L 545 138 L 522 108 Z"
                  fill="${isLit ? "#fef9c3" : "#e0f2fe"}" fill-opacity="0.75"
                  stroke="#0284c7" stroke-width="3"/>
            <!-- 水面の波線 -->
            <path d="M 467 165 Q 485 158 505 165 T 543 165" fill="none" stroke="#0ea5e9" stroke-width="2"/>
            <text x="505" y="210" text-anchor="middle" font-size="12" font-weight="bold" fill="#0369a1">水入り</text>
            <text x="505" y="228" text-anchor="middle" font-size="12" font-weight="bold" fill="#0369a1">ボトル</text>

            <!-- LED① -->
            <rect x="242" y="178" width="46" height="58" rx="8" fill="${isLit ? "#fef08a" : "#f8fafc"}" stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="2.5"/>
            <text x="265" y="212" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">LED①</text>

            <!-- LED② -->
            <rect x="372" y="178" width="46" height="58" rx="8" fill="${isLit ? "#fef08a" : "#f8fafc"}" stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="2.5"/>
            <text x="395" y="212" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">LED②</text>
        `,
        checkCircuit: (wires) => {
            const getConnected = (startId) => {
                const visited = new Set([startId]);
                const queue = [startId];
                while (queue.length > 0) {
                    const curr = queue.shift();
                    wires.forEach(([a, b]) => {
                        if (a === curr && !visited.has(b)) { visited.add(b); queue.push(b); }
                        if (b === curr && !visited.has(a)) { visited.add(a); queue.push(a); }
                    });
                }
                return visited;
            };

            const posGroup = getConnected("bat_pos");
            const negGroup = getConnected("bat_neg");

            if (posGroup.has("bat_neg")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚠️",
                    msg: "電池の＋と－が直接つながってショートしています！＋は＋同士、－は－同士でつなごう。"
                };
            }

            const led1Ok = posGroup.has("led1_pos") && negGroup.has("led1_neg");
            const led2Ok = posGroup.has("led2_pos") && negGroup.has("led2_neg");

            if (led1Ok && led2Ok) {
                return {
                    lit: true,
                    type: "success",
                    icon: "🎉",
                    msg: "大成功！並列2灯LEDの光を水入りペットボトルが乱反射させ、部屋全体を照らすランタンが完成しました！牛乳やスポーツドリンクを数滴混ぜるとさらに光が広がります！"
                };
            }

            if (led1Ok || led2Ok) {
                return {
                    lit: false,
                    type: "normal",
                    icon: "💡",
                    msg: "1つ目のLEDはOK！もう1つのLEDも『＋同士・－同士』で並列につないで2灯とも光らせよう！"
                };
            }

            return {
                lit: false,
                type: "normal",
                icon: "💡",
                msg: "『3V電池 ＋』をLED①・LED②の＋へ、『3V電池 －』をLED①・LED②の－へ並列につないでみよう！"
            };
        }
    },
    29: {
        tabLabel: "サバイバル6：赤＆白2色切替ライト",
        subtitle: "STAGE 29 / 夜間の避難・地図確認で目がくらまない防災プロの知恵",
        title: "夜間避難に最適！赤色＆白色 2色切替ライト",
        parts: [
            "単3乾電池 × 2本（直列3V）",
            "白色LED × 1個（作業・点検用）",
            "赤色LED × 1個（夜間移動・地図確認用）",
            "切替スイッチ（1回路2接点スライドスイッチ） × 1個",
            "抵抗（100Ω） × 1個"
        ],
        howto: "真っ暗な避難所や夜道で白い強い光を見ると、瞳孔が閉じて周りが見えなくなってしまいます。防災のプロは夜間の移動や地図確認に『赤色LED』を使います！切替スイッチで白と赤を切り替えられるライトを作ろう！",
            pins: [
            { id: "bat_pos",   x: 95,  y: 120, label: "3V電池 ＋", color: "#ef4444" },
            { id: "bat_neg",   x: 95,  y: 280, label: "3V電池 －", color: "#3b82f6" },
            { id: "sw_common", x: 200, y: 205, label: "SW 共通入口", color: "#f59e0b" },
            { id: "sw_white",  x: 325, y: 100, label: "SW 白側出力", color: "#94a3b8" },
            { id: "sw_red",    x: 325, y: 295, label: "SW 赤側出力", color: "#ef4444" },
            { id: "ledW_pos",  x: 465, y: 110, label: "白色LED ＋", color: "#ef4444" },
            { id: "ledW_neg",  x: 465, y: 180, label: "白色LED －", color: "#3b82f6" },
            { id: "ledR_pos",  x: 465, y: 250, label: "赤色LED ＋", color: "#ef4444" },
            { id: "ledR_neg",  x: 465, y: 320, label: "赤色LED －", color: "#3b82f6" }
        ],
        drawParts: (isLit, swOn) => {
            const whiteLit = isLit && swOn;
            const redLit = isLit && !swOn;
            return `
                <!-- 3V電池 -->
                <rect x="55" y="168" width="80" height="84" rx="8" fill="#1e294a" stroke="#475569" stroke-width="3"/>
                <text x="95" y="206" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffffff">単3×2本</text>
                <text x="95" y="226" text-anchor="middle" font-size="12" font-weight="bold" fill="#fbbf24">3.0V電源</text>

                <!-- 2色切替スイッチ（右にずらして共通入口ピンと分離） -->
                <g id="interactiveSwitch" style="cursor: pointer;">
                    <rect x="245" y="152" width="160" height="106" rx="12" fill="#f8fafc" stroke="#0284c7" stroke-width="2.5"/>
                    <text x="325" y="173" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0f294a">2色切替スイッチ</text>
                    <rect x="265" y="182" width="120" height="32" rx="16" fill="${swOn ? "#38bdf8" : "#ef4444"}"/>
                    <circle cx="${swOn ? 285 : 365}" cy="198" r="12" fill="#ffffff"/>
                    <text x="325" y="233" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${swOn ? "#0369a1" : "#b91c1c"}">
                        ${swOn ? "☀️ 現在：白色モード" : "🌙 現在：赤色モード"}
                    </text>
                    <text x="325" y="249" text-anchor="middle" font-size="10" fill="#475569">（タップで色切替）</text>
                </g>

                <!-- 白色LED（右上） -->
                ${whiteLit ? `<circle cx="545" cy="145" r="55" fill="url(#ledGlow)"/>` : ""}
                <rect x="520" y="118" width="50" height="54" rx="8" fill="${whiteLit ? "#ffffff" : "#e2e8f0"}" stroke="${whiteLit ? "#eab308" : "#64748b"}" stroke-width="3"/>
                <text x="545" y="143" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e294b">白色</text>
                <text x="545" y="159" text-anchor="middle" font-size="10.5" fill="#475569">作業用</text>

                <!-- 赤色LED（右下） -->
                ${redLit ? `<circle cx="545" cy="285" r="55" fill="#ef4444" fill-opacity="0.45"/>` : ""}
                <rect x="520" y="258" width="50" height="54" rx="8" fill="${redLit ? "#ef4444" : "#fee2e2"}" stroke="${redLit ? "#b91c1c" : "#f87171"}" stroke-width="3"/>
                <text x="545" y="283" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${redLit ? "#ffffff" : "#991b1b"}">赤色</text>
                <text x="545" y="299" text-anchor="middle" font-size="10.5" fill="${redLit ? "#fef2f2" : "#b91c1c"}">夜間用</text>
            `;
        },
        checkCircuit: (wires, swOn) => {
            const getConnected = (startId) => {
                const visited = new Set([startId]);
                const queue = [startId];
                while (queue.length > 0) {
                    const curr = queue.shift();
                    wires.forEach(([a, b]) => {
                        if (a === curr && !visited.has(b)) { visited.add(b); queue.push(b); }
                        if (b === curr && !visited.has(a)) { visited.add(a); queue.push(a); }
                    });
                }
                return visited;
            };

            const posGroup = getConnected("bat_pos");
            const negGroup = getConnected("bat_neg");

            if (posGroup.has("bat_neg")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚠️",
                    msg: "電池の＋と－が直接つながってショートしています！"
                };
            }

            const commonOk = posGroup.has("sw_common");
            const whitePathOk = commonOk && getConnected("sw_white").has("ledW_pos") && negGroup.has("ledW_neg");
            const redPathOk = commonOk && getConnected("sw_red").has("ledR_pos") && negGroup.has("ledR_neg");

            if (whitePathOk && redPathOk) {
                return {
                    lit: true,
                    type: "success",
                    icon: "🎉",
                    msg: swOn
                        ? "大成功！『白色モード』で点灯中！中央のスイッチをタップすると『赤色モード』に切り替わります！"
                        : "大成功！『赤色モード』で点灯中！夜間の避難や周囲の人が寝ている場所でも眩しくなく安全に移動できます！"
                };
            }

            if (whitePathOk || redPathOk) {
                return {
                    lit: false,
                    type: "normal",
                    icon: "💡",
                    msg: "片方のLEDの回路はOK！もう片方の色（白または赤）も切替スイッチと電池－につないで2色とも切り替えられるようにしよう！"
                };
            }

            return {
                lit: false,
                type: "normal",
                icon: "💡",
                msg: "『3V電池 ＋』→『切替SW 共通入口』につなぎ、『SW 白側出力』を白色LED＋へ、『SW 赤側出力』を赤色LED＋へつなごう！"
            };
        }
    },
    30: {
        tabLabel: "サバイバル最終試験：防災基地局",
        subtitle: "STAGE 30（全30問 最終試験） / 身近なモノで光と音を同時に動かす集大成！",
        title: "【サバイバル最終試験】身近なモノで作る最強防災基地局",
        parts: [
            "単3電池（1.5V）×1 ＋ 単4電池（1.5V）×1 ＋ アルミホイル（直列3V電源）",
            "10円玉スイッチ（アルミ導線・節電ON/OFF用）",
            "水入りペットボトル ＋ 白色LED × 2個（並列ランタン）",
            "電子ブザー（救助要請アラーム） × 1個"
        ],
        howto: "全30問の集大成！①『単3』と『単4』を直列につないで3.0Vを作り、②『10円玉スイッチ』を通して、③『ボトルLED①・②』と『救助ブザー』のすべてに並列で電気を流そう！配線後に10円玉スイッチをONにして光と音が同時に動けば全30問完全制覇です！",
        pins: [
            { id: "aa_pos",   x: 75,  y: 95,  label: "単3 ＋", color: "#ef4444" },
            { id: "aa_neg",   x: 75,  y: 300, label: "単3 －", color: "#3b82f6" },
            { id: "aaa_pos",  x: 175, y: 95,  label: "単4 ＋", color: "#ef4444" },
            { id: "aaa_neg",  x: 175, y: 300, label: "単4 －", color: "#3b82f6" },
            { id: "coin_in",  x: 275, y: 95,  label: "10円玉 左", color: "#f59e0b" },
            { id: "coin_out", x: 275, y: 300, label: "10円玉 右", color: "#f59e0b" },
            { id: "led1_pos", x: 395, y: 70,  label: "LED① ＋", color: "#ef4444" },
            { id: "led1_neg", x: 395, y: 205, label: "LED① －", color: "#3b82f6" },
            { id: "led2_pos", x: 505, y: 70,  label: "LED② ＋", color: "#ef4444" },
            { id: "led2_neg", x: 505, y: 205, label: "LED② －", color: "#3b82f6" },
            { id: "buz_pos",  x: 450, y: 280, label: "ブザー ＋", color: "#ef4444" },
            { id: "buz_neg",  x: 450, y: 365, label: "ブザー －", color: "#3b82f6" }
        ],
        drawParts: (isLit, swOn) => `
            <!-- 単3・単4ミックス電源 -->
            <rect x="48" y="150" width="54" height="80" rx="6" fill="#1e294a" stroke="#475569" stroke-width="2.5"/>
            <text x="75" y="190" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">単3</text>
            <text x="75" y="208" text-anchor="middle" font-size="10" fill="#fbbf24">1.5V</text>

            <rect x="152" y="156" width="46" height="72" rx="5" fill="#0f766e" stroke="#115e59" stroke-width="2.5"/>
            <text x="175" y="192" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#ffffff">単4</text>
            <text x="175" y="209" text-anchor="middle" font-size="10" fill="#fde047">1.5V</text>

            <!-- 10円玉スイッチ -->
            <g id="interactiveSwitch" style="cursor: pointer;">
                <rect x="232" y="148" width="86" height="88" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="2.5"/>
                <circle cx="275" cy="184" r="20" fill="${swOn ? "#d97706" : "#fde68a"}" stroke="#b45309" stroke-width="2.5"/>
                <text x="275" y="189" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${swOn ? "#ffffff" : "#92400e"}">10円玉</text>
                <text x="275" y="222" text-anchor="middle" font-size="10" font-weight="bold" fill="#b45309">
                    ${swOn ? "👆 ON中" : "👆 タップ"}
                </text>
            </g>

            <!-- ペットボトルランタン背景（LED①・②を包む） -->
            ${isLit ? `<ellipse cx="450" cy="145" rx="95" ry="68" fill="url(#ledGlow)"/>` : ""}
            <rect x="355" y="122" width="190" height="46" rx="10" fill="${isLit ? "#fef9c3" : "#e0f2fe"}" fill-opacity="0.7" stroke="#0284c7" stroke-width="2"/>
            <text x="450" y="149" text-anchor="middle" font-size="11" font-weight="bold" fill="#0369a1">🧴 ボトルランタン2灯</text>

            <!-- 救助ブザー（右下） -->
            <circle cx="535" cy="322" r="28" fill="${isLit ? "#fee2e2" : "#f1f5f9"}" stroke="${isLit ? "#ef4444" : "#64748b"}" stroke-width="3"/>
            <text x="535" y="320" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e293b">ブザー</text>
            <text x="535" y="335" text-anchor="middle" font-size="10" fill="${isLit ? "#dc2626" : "#64748b"}">${isLit ? "🔊 ピー！" : "待機"}</text>
        `,
        checkCircuit: (wires, swOn) => {
            const getConnected = (startId) => {
                const visited = new Set([startId]);
                const queue = [startId];
                while (queue.length > 0) {
                    const curr = queue.shift();
                    wires.forEach(([a, b]) => {
                        if (a === curr && !visited.has(b)) { visited.add(b); queue.push(b); }
                        if (b === curr && !visited.has(a)) { visited.add(a); queue.push(a); }
                    });
                }
                return visited;
            };

            // パターンA：単3(－)がマイナス基準、単3(＋)と単4(－)が直列、単4(＋)がプラス基準
            const seriesA = getConnected("aa_pos").has("aaa_neg");
            // パターンB：単4(－)がマイナス基準、単4(＋)と単3(－)が直列、単3(＋)がプラス基準
            const seriesB = getConnected("aaa_pos").has("aa_neg");

            if (!seriesA && !seriesB) {
                return {
                    lit: false,
                    type: "normal",
                    icon: "🔋",
                    msg: "まずは『単3』と『単4』を直列（＋と－）につないで3.0Vの電源を作ろう！"
                };
            }

            const mainPos = seriesA ? getConnected("aaa_pos") : getConnected("aa_pos");
            const mainNeg = seriesA ? getConnected("aa_neg") : getConnected("aaa_neg");

            if (mainPos.has(seriesA ? "aa_neg" : "aaa_neg")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚠️",
                    msg: "電源の＋と－が直接つながってショートしています！"
                };
            }

            // 10円玉スイッチのどちらかの端が電源＋につながり、もう片方の端から負荷側へ出力されているか
            let afterCoinPos = null;
            if (mainPos.has("coin_in") && !mainPos.has("coin_out")) {
                afterCoinPos = getConnected("coin_out");
            } else if (mainPos.has("coin_out") && !mainPos.has("coin_in")) {
                afterCoinPos = getConnected("coin_in");
            }

            if (!afterCoinPos) {
                return {
                    lit: false,
                    type: "normal",
                    icon: "🪙",
                    msg: "3.0V電源の＋を『10円玉』の片方の端につなぎ、もう片方の端からLED①・LED②・ブザーの＋へ電気を配ろう！"
                };
            }

            const led1Ok = afterCoinPos.has("led1_pos") && mainNeg.has("led1_neg");
            const led2Ok = afterCoinPos.has("led2_pos") && mainNeg.has("led2_neg");
            const buzOk  = afterCoinPos.has("buz_pos")  && mainNeg.has("buz_neg");
            const readyCount = [led1Ok, led2Ok, buzOk].filter(Boolean).length;

            if (readyCount === 3) {
                if (!swOn) {
                    return {
                        lit: false,
                        type: "normal",
                        icon: "🪙",
                        msg: "すべての配線が完璧です！中央の『10円玉』をタップしてONにすると、光と音が同時に起動します！"
                    };
                }
                return {
                    lit: true,
                    isBuzzer: true,
                    type: "success",
                    icon: "👑",
                    msg: "祝・全30問完全制覇！！身近なモノ（単3＋単4・10円玉・ペットボトル）だけで光と音の最強防災基地局が完成しました！あなたは立派な防災電子工作マスターです！"
                };
            }

            return {
                lit: false,
                type: "normal",
                icon: "💡",
                msg: `現在 ${readyCount} / 3 個（LED①・LED②・ブザー）が正しくつながっています！残りも並列につないで全部動かそう！`
            };
        }
    }
});