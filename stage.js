const STAGES = {
    1: {
        tabLabel: "初級：ボタン電池ライト", // ← この1行を追加！
        subtitle: "STAGE 1 / ハンダ付け不要・5分で完成",
        title: "ボタン電池で作るミニLEDライト",
        parts: [
            "ボタン電池（CR2032・3V） × 1個",
            "LED（発光ダイオード） × 1個",
            "セロハンテープ（固定用）"
        ],
        howto: "LEDの『長い足（＋）』を電池の『＋面』に、LEDの『短い足（－）』を電池の『－面』につなぐだけ！ボタン電池なら抵抗なしでも安全に光ります。",
        pins: [
            { id: "bat_pos", x: 225, y: 150, label: "電池 ＋ (3V)", color: "#ef4444" },
            { id: "bat_neg", x: 225, y: 270, label: "電池 － (GND)", color: "#3b82f6" },
            { id: "led_pos", x: 385, y: 150, label: "LED 長い足(＋)", color: "#ef4444" },
            { id: "led_neg", x: 385, y: 270, label: "LED 短い足(－)", color: "#3b82f6" }
        ],
        drawParts: (isLit) => `
            <circle cx="130" cy="210" r="65" fill="#cbd5e1" stroke="#64748b" stroke-width="4"/>
            <circle cx="130" cy="210" r="52" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
            <text x="130" y="205" text-anchor="middle" font-size="16" font-weight="bold" fill="#334155">CR2032</text>
            <text x="130" y="226" text-anchor="middle" font-size="14" fill="#475569">3V ボタン電池</text>
            ${isLit ? `<circle cx="470" cy="210" r="85" fill="url(#ledGlow)"/>` : ""}
            <path d="M 445 230 L 445 190 A 25 25 0 0 1 495 190 L 495 230 Z"
                  fill="${isLit ? "#fef08a" : "#ffffff"}"
                  stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="4"/>
            <rect x="440" y="230" width="60" height="10" rx="3" fill="#94a3b8"/>
            <text x="470" y="265" text-anchor="middle" font-size="14" font-weight="bold" fill="#334155">LED</text>
        `,
        checkCircuit: (wires) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));
            if (hasWire("bat_pos", "led_neg") || hasWire("bat_neg", "led_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚠️",
                    msg: "向きが逆です！LEDは電気を一方向にしか通しません。『＋と＋』『－と－』をつないでみよう。"
                };
            }
            if (hasWire("bat_pos", "led_pos") && hasWire("bat_neg", "led_neg")) {
                return {
                    lit: true,
                    type: "success",
                    icon: "🎉",
                    msg: "大成功！LEDがピカッと光りました！実際の工作でも、電池をLEDの足で挟んでテープで巻くだけで非常灯になります。"
                };
            }
            return {
                lit: false,
                type: "normal",
                icon: "💡",
                msg: "あと1本つなぐと光ります！同じ色の＋同士、－同士をつないでみよう。"
            };
        }
    },
    2: {
        tabLabel: "中級：抵抗つきランタン", // ← この1行を追加！
        subtitle: "STAGE 2 / 長時間使える本格ランタン回路",
        title: "単3電池2本＋抵抗の防災ランタン",
        parts: [
            "単3乾電池 × 2本（直列で3V）",
            "抵抗（100Ω〜220Ω） × 1個",
            "LED × 1個",
            "導線（またはアルミホイル）"
        ],
        howto: "乾電池パワーでLEDが焼き切れないよう、間に『抵抗（安全パーツ）』を1つ挟みます。『電池(＋) → 抵抗 → LED(＋)』の順につないでみよう！",
        pins: [
            { id: "bat_pos", x: 130, y: 130, label: "電池 ＋ (3V)", color: "#ef4444" },
            { id: "bat_neg", x: 130, y: 310, label: "電池 －", color: "#3b82f6" },
            { id: "res_in", x: 270, y: 130, label: "抵抗 入口", color: "#f59e0b" },
            { id: "res_out", x: 380, y: 130, label: "抵抗 出口", color: "#f59e0b" },
            { id: "led_pos", x: 480, y: 160, label: "LED ＋", color: "#ef4444" },
            { id: "led_neg", x: 480, y: 310, label: "LED －", color: "#3b82f6" }
        ],
        drawParts: (isLit) => `
            <rect x="65" y="150" width="55" height="140" rx="6" fill="#1e293b" stroke="#475569" stroke-width="3"/>
            <rect x="82" y="140" width="20" height="10" fill="#94a3b8"/>
            <text x="92" y="225" text-anchor="middle" font-size="12" fill="#ffffff" font-weight="bold">単3×2</text>
            <rect x="285" y="116" width="80" height="28" rx="8" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
            <line x1="305" y1="116" x2="305" y2="144" stroke="#b91c1c" stroke-width="5"/>
            <line x1="325" y1="116" x2="325" y2="144" stroke="#1d4ed8" stroke-width="5"/>
            <line x1="345" y1="116" x2="345" y2="144" stroke="#b45309" stroke-width="5"/>
            <text x="325" y="102" text-anchor="middle" font-size="13" font-weight="bold" fill="#92400e">抵抗（安全パーツ）</text>
            ${isLit ? `<circle cx="515" cy="235" r="85" fill="url(#ledGlow)"/>` : ""}
            <path d="M 490 255 L 490 215 A 25 25 0 0 1 540 215 L 540 255 Z"
                  fill="${isLit ? "#fef08a" : "#ffffff"}"
                  stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="4"/>
            <rect x="485" y="255" width="60" height="10" rx="3" fill="#94a3b8"/>
            <text x="515" y="288" text-anchor="middle" font-size="14" font-weight="bold" fill="#334155">LED</text>
        `,
        checkCircuit: (wires) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));
            if (hasWire("bat_pos", "led_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔥",
                    msg: "注意！乾電池を抵抗なしでLEDに直結すると、電気が強すぎてLEDが壊れます。必ず『抵抗』を経由しよう！"
                };
            }
            if (hasWire("bat_pos", "led_neg") || hasWire("res_out", "led_neg") || hasWire("bat_neg", "led_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚠️",
                    msg: "プラスとマイナスが逆になっています！LEDの＋側を抵抗へ、－側を電池の－へつなぎましょう。"
                };
            }
            const pathPlus = (hasWire("bat_pos", "res_in") && hasWire("res_out", "led_pos")) ||
                (hasWire("bat_pos", "res_out") && hasWire("res_in", "led_pos"));
            const pathMinus = hasWire("bat_neg", "led_neg");
            if (pathPlus && pathMinus) {
                return {
                    lit: true,
                    type: "success",
                    icon: "🎉",
                    msg: "完璧です！抵抗で電流をコントロールしながら、明るく安全な防災LEDランタンが点灯しました！"
                };
            }
            return {
                lit: false,
                type: "normal",
                icon: "🔧",
                msg: "良い調子です！『電池(＋) → 抵抗 → LED(＋)』と『電池(－) → LED(－)』の3本の線をつないでみよう。"
            };
        }
    },
    3: {
        tabLabel: "上級：スイッチつき防災灯", // ← この1行を追加！
        subtitle: "STAGE 3 / 節電できる実用防災ライト",
        title: "スイッチ付き！節電LED防災灯",
        parts: [
            "単3乾電池 × 2本（3V）",
            "スイッチ（トグル・スライドスイッチ等） × 1個",
            "抵抗（100Ω〜220Ω） × 1個",
            "LED × 1個"
        ],
        howto: "使わないときに電池を節約できるよう、途中に『スイッチ』を入れます。『電池(＋) → スイッチ → 抵抗 → LED(＋)』の順につないで、完成後にスイッチをタップしてON/OFFしてみよう！",
        pins: [
            { id: "bat_pos", x: 115, y: 120, label: "電池 ＋", color: "#ef4444" },
            { id: "bat_neg", x: 115, y: 310, label: "電池 －", color: "#3b82f6" },
            { id: "sw_in", x: 205, y: 120, label: "スイッチ入口", color: "#10b981" },
            { id: "sw_out", x: 295, y: 120, label: "スイッチ出口", color: "#10b981" },
            { id: "res_in", x: 365, y: 120, label: "抵抗 入口", color: "#f59e0b" },
            { id: "res_out", x: 455, y: 120, label: "抵抗 出口", color: "#f59e0b" },
            { id: "led_pos", x: 515, y: 170, label: "LED ＋", color: "#ef4444" },
            { id: "led_neg", x: 515, y: 310, label: "LED －", color: "#3b82f6" }
        ],
        drawParts: (isLit, swOn) => `
            <!-- 単3電池2本 -->
            <rect x="40" y="145" width="52" height="140" rx="6" fill="#1e293b" stroke="#475569" stroke-width="3"/>
            <rect x="56" y="135" width="20" height="10" fill="#94a3b8"/>
            <text x="66" y="220" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="bold">単3×2</text>

            <!-- スイッチ（タップでON/OFF切り替え可能！） -->
            <g id="interactiveSwitch" style="cursor: pointer;">
                <rect x="210" y="70" width="80" height="36" rx="8" fill="${swOn ? '#10b981' : '#64748b'}" stroke="#ffffff" stroke-width="2"/>
                <circle cx="${swOn ? 270 : 230}" cy="88" r="13" fill="#ffffff"/>
                <text x="250" y="58" text-anchor="middle" font-size="12" font-weight="bold" fill="#065f46">
                    スイッチ：${swOn ? "ON（点灯）" : "OFF（節電）"}
                </text>
            </g>

            <!-- 抵抗 -->
            <rect x="372" y="106" width="76" height="28" rx="8" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
            <line x1="392" y1="106" x2="392" y2="134" stroke="#b91c1c" stroke-width="5"/>
            <line x1="410" y1="106" x2="410" y2="134" stroke="#1d4ed8" stroke-width="5"/>
            <line x1="428" y1="106" x2="428" y2="134" stroke="#b45309" stroke-width="5"/>
            <text x="410" y="94" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400e">抵抗</text>

            <!-- LED発光エフェクト -->
            ${isLit ? `<circle cx="545" cy="240" r="80" fill="url(#ledGlow)"/>` : ""}

            <!-- LED -->
            <path d="M 522 258 L 522 222 A 23 23 0 0 1 568 222 L 568 258 Z"
                  fill="${isLit ? "#fef08a" : "#ffffff"}"
                  stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="4"/>
            <rect x="518" y="258" width="54" height="10" rx="3" fill="#94a3b8"/>
            <text x="545" y="288" text-anchor="middle" font-size="13" font-weight="bold" fill="#334155">LED</text>
        `,
        checkCircuit: (wires, swOn) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));

            // 抵抗を通さず直結した場合
            if (hasWire("bat_pos", "led_pos") || hasWire("sw_out", "led_pos") || hasWire("sw_in", "led_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔥",
                    msg: "注意！LEDの前には必ず『抵抗』を入れましょう。直接つなぐとLEDが壊れてしまいます。"
                };
            }

            // 逆接続チェック
            if (hasWire("bat_pos", "led_neg") || hasWire("res_out", "led_neg") || hasWire("bat_neg", "led_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚠️",
                    msg: "プラスとマイナスが逆です！LEDの＋側を抵抗へ、－側を電池の－へつなぎましょう。"
                };
            }

            // 正解ルート：電池＋ → スイッチ → 抵抗 → LED＋ かつ 電池－ → LED－
            const swConnected = (hasWire("bat_pos", "sw_in") && hasWire("sw_out", "res_in")) ||
                (hasWire("bat_pos", "sw_out") && hasWire("sw_in", "res_in")) ||
                (hasWire("bat_pos", "sw_in") && hasWire("sw_out", "res_out")) ||
                (hasWire("bat_pos", "sw_out") && hasWire("sw_in", "res_out"));
            const resToLed = hasWire("res_out", "led_pos") || hasWire("res_in", "led_pos");
            const minusConnected = hasWire("bat_neg", "led_neg");

            if (swConnected && resToLed && minusConnected) {
                if (swOn) {
                    return {
                        lit: true,
                        type: "success",
                        icon: "🎉",
                        msg: "大成功！スイッチ付き防災LED灯が完成しました！上の緑の『スイッチ』をタップすると消灯（節電）できます！"
                    };
                } else {
                    return {
                        lit: false,
                        type: "success",
                        icon: "🔋",
                        msg: "回路は完璧です！現在スイッチがOFF（節電中）です。上の『スイッチ』をタップしてONにしてみよう！"
                    };
                }
            }

            return {
                lit: false,
                type: "normal",
                icon: "🔧",
                msg: "『電池＋ → スイッチ → 抵抗 → LED＋』と『電池－ → LED－』の4本の線をつないでみよう！"
            };
        }
    },
    4: {
        tabLabel: "応用：2灯ツインLED", // ← この1行を追加！
        subtitle: "STAGE 4 / 並列つなぎで2倍の明るさ！",
        title: "2灯式！明るいツインLEDランタン",
        parts: [
            "単3乾電池 × 2本（3V）",
            "抵抗（100Ω〜220Ω） × 2個（LED1つにつき1個！）",
            "LED × 2個"
        ],
        howto: "1個のLEDでは暗いとき、2個のLEDを『並列（へいれつ）』につなぎます。ポイントは『LED1個ごとに抵抗を1個つける』こと！2つともピカッと光らせてみよう。",
        pins: [
            { id: "bat_pos", x: 110, y: 150, label: "電池 ＋", color: "#ef4444" },
            { id: "bat_neg", x: 110, y: 290, label: "電池 －", color: "#3b82f6" },
            { id: "res1_in", x: 220, y: 110, label: "抵抗1 入口", color: "#f59e0b" },
            { id: "res1_out", x: 320, y: 110, label: "抵抗1 出口", color: "#f59e0b" },
            { id: "led1_pos", x: 430, y: 110, label: "LED1 ＋", color: "#ef4444" },
            { id: "led1_neg", x: 520, y: 150, label: "LED1 －", color: "#3b82f6" },
            { id: "res2_in", x: 220, y: 240, label: "抵抗2 入口", color: "#f59e0b" },
            { id: "res2_out", x: 320, y: 240, label: "抵抗2 出口", color: "#f59e0b" },
            { id: "led2_pos", x: 430, y: 240, label: "LED2 ＋", color: "#ef4444" },
            { id: "led2_neg", x: 520, y: 290, label: "LED2 －", color: "#3b82f6" }
        ],
        drawParts: (isLit) => `
            <!-- 単3電池2本 -->
            <rect x="35" y="150" width="52" height="140" rx="6" fill="#1e293b" stroke="#475569" stroke-width="3"/>
            <rect x="51" y="140" width="20" height="10" fill="#94a3b8"/>
            <text x="61" y="225" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="bold">単3×2</text>

            <!-- 抵抗1 -->
            <rect x="232" y="96" width="76" height="26" rx="7" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
            <line x1="250" y1="96" x2="250" y2="122" stroke="#b91c1c" stroke-width="4"/>
            <line x1="270" y1="96" x2="270" y2="122" stroke="#1d4ed8" stroke-width="4"/>
            <line x1="290" y1="96" x2="290" y2="122" stroke="#b45309" stroke-width="4"/>
            <text x="270" y="86" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">抵抗1</text>

            <!-- 抵抗2 -->
            <rect x="232" y="226" width="76" height="26" rx="7" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
            <line x1="250" y1="226" x2="250" y2="252" stroke="#b91c1c" stroke-width="4"/>
            <line x1="270" y1="226" x2="270" y2="252" stroke="#1d4ed8" stroke-width="4"/>
            <line x1="290" y1="226" x2="290" y2="252" stroke="#b45309" stroke-width="4"/>
            <text x="270" y="216" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">抵抗2</text>

            <!-- LED1 発光＆イラスト -->
            ${isLit ? `<circle cx="475" cy="115" r="65" fill="url(#ledGlow)"/>` : ""}
            <path d="M 455 130 L 455 100 A 20 20 0 0 1 495 100 L 495 130 Z"
                  fill="${isLit ? "#fef08a" : "#ffffff"}" stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="3"/>
            <text x="475" y="148" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">LED 1</text>

            <!-- LED2 発光＆イラスト -->
            ${isLit ? `<circle cx="475" cy="245" r="65" fill="url(#ledGlow)"/>` : ""}
            <path d="M 455 260 L 455 230 A 20 20 0 0 1 495 230 L 495 260 Z"
                  fill="${isLit ? "#fef08a" : "#ffffff"}" stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="3"/>
            <text x="475" y="278" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">LED 2</text>
        `,
        checkCircuit: (wires) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));

            if (hasWire("bat_pos", "led1_pos") || hasWire("bat_pos", "led2_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔥",
                    msg: "抵抗なしで電池とLEDを直接つながないで！必ず『抵抗1』と『抵抗2』を通そう。"
                };
            }

            if (hasWire("bat_pos", "led1_neg") || hasWire("bat_pos", "led2_neg") ||
                hasWire("bat_neg", "led1_pos") || hasWire("bat_neg", "led2_pos") ||
                hasWire("res1_out", "led1_neg") || hasWire("res2_out", "led2_neg")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚠️",
                    msg: "プラスとマイナスが逆になっています！LEDの＋側を抵抗へ、－側を電池の－へつなぎましょう。"
                };
            }

            const line1Plus = (hasWire("bat_pos", "res1_in") && hasWire("res1_out", "led1_pos")) ||
                (hasWire("bat_pos", "res1_out") && hasWire("res1_in", "led1_pos"));
            const line2Plus = (hasWire("bat_pos", "res2_in") && hasWire("res2_out", "led2_pos")) ||
                (hasWire("bat_pos", "res2_out") && hasWire("res2_in", "led2_pos"));

            const line1Ok = line1Plus && hasWire("bat_neg", "led1_neg");
            const line2Ok = line2Plus && hasWire("bat_neg", "led2_neg");

            if (line1Ok && line2Ok) {
                return {
                    lit: true,
                    type: "success",
                    icon: "✨",
                    msg: "大成功！『並列つなぎ』で2つのLEDが同時に明るく光りました！停電時もこれなら部屋をしっかり照らせます。"
                };
            }

            if (line1Ok || line2Ok) {
                return {
                    lit: false,
                    type: "normal",
                    icon: "💡",
                    msg: "片方のLEDの配線ができました！もう1つのLEDも同じように『電池＋ → 抵抗 → LED＋』と『電池－ → LED－』でつなごう！"
                };
            }

            return {
                lit: false,
                type: "normal",
                icon: "🔧",
                msg: "『電池＋』から『抵抗1』と『抵抗2』の2手に分けて、それぞれのLEDにつないでみよう！"
            };
        }
    },

    5: {
        tabLabel: "防災：救助ブザー", // ← この1行を追加！
        subtitle: "STAGE 5 / 音で助けを呼ぶ防災・防犯回路",
        title: "救助を呼ぶ！電子ブザーアラーム",
        parts: [
            "単3乾電池 × 2本（3V）",
            "スイッチ（押しボタン・トグル等） × 1個",
            "電子ブザー（3V用・極性あり） × 1個"
        ],
        howto: "災害で閉じ込められたときや防犯用に、音で居場所を知らせる回路です。電子ブザーにも『＋（赤）』と『－（黒）』があります。スイッチをつないでONにすると本物のブザー音が鳴ります！",
        pins: [
            { id: "bat_pos", x: 125, y: 140, label: "電池 ＋ (3V)", color: "#ef4444" },
            { id: "bat_neg", x: 125, y: 300, label: "電池 －", color: "#3b82f6" },
            { id: "sw_in", x: 245, y: 140, label: "スイッチ入口", color: "#10b981" },
            { id: "sw_out", x: 355, y: 140, label: "スイッチ出口", color: "#10b981" },
            { id: "buz_pos", x: 465, y: 165, label: "ブザー ＋(赤)", color: "#ef4444" },
            { id: "buz_neg", x: 465, y: 300, label: "ブザー －(黒)", color: "#3b82f6" }
        ],
        drawParts: (isLit, swOn) => `
            <!-- 単3電池2本 -->
            <rect x="45" y="150" width="52" height="140" rx="6" fill="#1e293b" stroke="#475569" stroke-width="3"/>
            <rect x="61" y="140" width="20" height="10" fill="#94a3b8"/>
            <text x="71" y="225" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="bold">単3×2</text>

            <!-- スイッチ -->
            <g id="interactiveSwitch" style="cursor: pointer;">
                <rect x="260" y="86" width="80" height="36" rx="8" fill="${swOn ? '#10b981' : '#64748b'}" stroke="#ffffff" stroke-width="2"/>
                <circle cx="${swOn ? 320 : 280}" cy="104" r="13" fill="#ffffff"/>
                <text x="300" y="74" text-anchor="middle" font-size="12" font-weight="bold" fill="#065f46">
                    スイッチ：${swOn ? "ON（鳴動）" : "OFF（停止）"}
                </text>
            </g>

            <!-- 音波エフェクト（鳴動時） -->
            ${isLit ? `
                <circle cx="515" cy="230" r="65" fill="none" stroke="#ef4444" stroke-width="4" stroke-dasharray="8 6"/>
                <circle cx="515" cy="230" r="82" fill="none" stroke="#f97316" stroke-width="3" stroke-dasharray="6 8"/>
            ` : ""}

            <!-- 電子ブザーイラスト -->
            <circle cx="515" cy="230" r="44" fill="#1e293b" stroke="${isLit ? '#ef4444' : '#64748b'}" stroke-width="4"/>
            <circle cx="515" cy="230" r="14" fill="#475569"/>
            <text x="515" y="294" text-anchor="middle" font-size="13" font-weight="bold" fill="#334155">電子ブザー</text>
        `,
        checkCircuit: (wires, swOn) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));

            if (hasWire("bat_pos", "buz_neg") || hasWire("sw_out", "buz_neg") || hasWire("bat_neg", "buz_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚠️",
                    msg: "向きが逆です！電子ブザーも『＋（赤）を電池＋側』『－（黒）を電池－側』につなぎます。"
                };
            }

            const plusOk = (hasWire("bat_pos", "sw_in") && hasWire("sw_out", "buz_pos")) ||
                (hasWire("bat_pos", "sw_out") && hasWire("sw_in", "buz_pos"));
            const minusOk = hasWire("bat_neg", "buz_neg");

            if (plusOk && minusOk) {
                if (swOn) {
                    return {
                        lit: true,
                        isBuzzer: true,
                        type: "success",
                        icon: "📢",
                        msg: "ピーッ！救助ブザーが鳴りました！上の『スイッチ』をタップすると音を止められます。"
                    };
                } else {
                    return {
                        lit: false,
                        type: "success",
                        icon: "🔇",
                        msg: "回路は完璧です！上の『スイッチ』をタップしてONにすると、救助ブザーが鳴ります！"
                    };
                }
            }

            return {
                lit: false,
                type: "normal",
                icon: "📢",
                msg: "『電池＋ → スイッチ → ブザー＋(赤)』と『電池－ → ブザー－(黒)』をつないでみよう！"
            };
        }
    },

        6: {
        tabLabel: "応用2：直列＋2灯ライト",
        subtitle: "STAGE 6 / 電池の直列とLEDの並列を組み合わせよう！",
        title: "電池2本直列！ハイパワー2灯ランタン",
        parts: [
            "単3乾電池（1.5V） × 2本（バラバラの状態）",
            "抵抗（100Ω〜220Ω） × 2個",
            "LED × 2個"
        ],
        howto: "1.5Vの電池1本ではLEDが光りません！まず電池2本を『直列（電池1の＋と電池2の－をつなぐ）』にして3Vを作り、そこから2つのLEDへ抵抗を通して並列につなごう！（全7本）",
        pins: [
            { id: "b1_pos",   x: 90,  y: 95,  label: "電池1 ＋", color: "#ef4444" },
            { id: "b1_neg",   x: 90,  y: 215, label: "電池1 －", color: "#3b82f6" },
            { id: "b2_pos",   x: 90,  y: 265, label: "電池2 ＋", color: "#ef4444" },
            { id: "b2_neg",   x: 90,  y: 385, label: "電池2 －", color: "#3b82f6" },
            { id: "res1_in",  x: 225, y: 110, label: "抵抗1 入口", color: "#f59e0b" },
            { id: "res1_out", x: 325, y: 110, label: "抵抗1 出口", color: "#f59e0b" },
            { id: "led1_pos", x: 435, y: 110, label: "LED1 ＋", color: "#ef4444" },
            { id: "led1_neg", x: 525, y: 150, label: "LED1 －", color: "#3b82f6" },
            { id: "res2_in",  x: 225, y: 250, label: "抵抗2 入口", color: "#f59e0b" },
            { id: "res2_out", x: 325, y: 250, label: "抵抗2 出口", color: "#f59e0b" },
            { id: "led2_pos", x: 435, y: 250, label: "LED2 ＋", color: "#ef4444" },
            { id: "led2_neg", x: 525, y: 310, label: "LED2 －", color: "#3b82f6" }
        ],
        drawParts: (isLit) => `
            <!-- 単3電池1（上） -->
            <rect x="30" y="110" width="44" height="90" rx="5" fill="#1e293b" stroke="#475569" stroke-width="3"/>
            <rect x="44" y="102" width="16" height="8" fill="#94a3b8"/>
            <text x="52" y="155" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="bold">電池1</text>
            <text x="52" y="172" text-anchor="middle" font-size="10" fill="#cbd5e1">1.5V</text>

            <!-- 単3電池2（下） -->
            <rect x="30" y="280" width="44" height="90" rx="5" fill="#1e293b" stroke="#475569" stroke-width="3"/>
            <rect x="44" y="272" width="16" height="8" fill="#94a3b8"/>
            <text x="52" y="325" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="bold">電池2</text>
            <text x="52" y="342" text-anchor="middle" font-size="10" fill="#cbd5e1">1.5V</text>

            <!-- 抵抗1 -->
            <rect x="237" y="96" width="76" height="26" rx="7" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
            <line x1="255" y1="96" x2="255" y2="122" stroke="#b91c1c" stroke-width="4"/>
            <line x1="275" y1="96" x2="275" y2="122" stroke="#1d4ed8" stroke-width="4"/>
            <line x1="295" y1="96" x2="295" y2="122" stroke="#b45309" stroke-width="4"/>
            <text x="275" y="86" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">抵抗1</text>

            <!-- 抵抗2 -->
            <rect x="237" y="236" width="76" height="26" rx="7" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
            <line x1="255" y1="236" x2="255" y2="262" stroke="#b91c1c" stroke-width="4"/>
            <line x1="275" y1="236" x2="275" y2="262" stroke="#1d4ed8" stroke-width="4"/>
            <line x1="295" y1="236" x2="295" y2="262" stroke="#b45309" stroke-width="4"/>
            <text x="275" y="226" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">抵抗2</text>

            <!-- LED1 -->
            ${isLit ? `<circle cx="480" cy="115" r="65" fill="url(#ledGlow)"/>` : ""}
            <path d="M 460 130 L 460 100 A 20 20 0 0 1 500 100 L 500 130 Z"
                  fill="${isLit ? "#fef08a" : "#ffffff"}" stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="3"/>
            <text x="480" y="148" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">LED 1</text>

            <!-- LED2 -->
            ${isLit ? `<circle cx="480" cy="255" r="65" fill="url(#ledGlow)"/>` : ""}
            <path d="M 460 270 L 460 240 A 20 20 0 0 1 500 240 L 500 270 Z"
                  fill="${isLit ? "#fef08a" : "#ffffff"}" stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="3"/>
            <text x="480" y="288" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">LED 2</text>
        `,
        checkCircuit: (wires) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));

            // 電池同士の危険なショート・並列チェック
            if (hasWire("b1_pos", "b2_pos") && hasWire("b1_neg", "b2_neg")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚡",
                    msg: "それは電池の『並列つなぎ（1.5V）』です！LEDを光らせるには『直列つなぎ（3V）』にする必要があります。"
                };
            }
            if ((hasWire("b1_pos", "b2_neg") && hasWire("b1_neg", "b2_pos")) ||
                hasWire("b1_pos", "b1_neg") || hasWire("b2_pos", "b2_neg")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔥",
                    msg: "危険！電池がショート（短絡）して発熱します！電池同士をつなぐ線は1本だけにしよう。"
                };
            }

            // パターンA：電池1が上（b1_posが全体の＋、b1_negとb2_posを直結、b2_negが全体の－）
            const seriesA = hasWire("b1_neg", "b2_pos") && !hasWire("b1_pos", "b2_neg");
            // パターンB：電池2が上（b2_posが全体の＋、b2_negとb1_posを直結、b1_negが全体の－）
            const seriesB = hasWire("b2_neg", "b1_pos") && !hasWire("b1_neg", "b2_pos");

            if (!seriesA && !seriesB) {
                return {
                    lit: false,
                    type: "normal",
                    icon: "🔋",
                    msg: "まずは『電池1の－』と『電池2の＋』をつないで、2本の電池を直列（3V）にしよう！"
                };
            }

            const totalPos = seriesA ? "b1_pos" : "b2_pos";
            const totalNeg = seriesA ? "b2_neg" : "b1_neg";

            // 抵抗なし直結チェック
            if (hasWire(totalPos, "led1_pos") || hasWire(totalPos, "led2_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔥",
                    msg: "3Vの電気を抵抗なしでLEDに直結すると壊れます！必ず『抵抗1』と『抵抗2』を通そう。"
                };
            }

            const line1Plus = (hasWire(totalPos, "res1_in") && hasWire("res1_out", "led1_pos")) ||
                              (hasWire(totalPos, "res1_out") && hasWire("res1_in", "led1_pos"));
            const line2Plus = (hasWire(totalPos, "res2_in") && hasWire("res2_out", "led2_pos")) ||
                              (hasWire(totalPos, "res2_out") && hasWire("res2_in", "led2_pos"));

            const line1Ok = line1Plus && hasWire(totalNeg, "led1_neg");
            const line2Ok = line2Plus && hasWire(totalNeg, "led2_neg");

            if (line1Ok && line2Ok) {
                return {
                    lit: true,
                    type: "success",
                    icon: "🏆",
                    msg: "すごい！電池の『直列つなぎ（3V）』とLEDの『並列つなぎ』を完璧にマスターしました！"
                };
            }

            return {
                lit: false,
                type: "normal",
                icon: "💡",
                msg: "電池の直列つなぎ（3V）ができました！あとは全体の『＋』から2つの抵抗へ、全体の『－』から2つのLEDへつなごう！"
            };
        }
    },

    7: {
        tabLabel: "応用3：光と音の防災機",
        subtitle: "STAGE 7 / 1つの電池でLEDとブザーを同時制御！",
        title: "光と音！ハイブリッド防災アラーム",
        parts: [
            "単3乾電池 × 2本（3V）",
            "メインスイッチ × 1個",
            "抵抗（100Ω〜220Ω） × 1個（LED専用）",
            "LED × 1個 ＆ 電子ブザー（3V用） × 1個"
        ],
        howto: "1つのスイッチをONにすると『LEDが光り、同時にブザーも鳴る』複合回路を作ろう！ポイントは『LEDの前には抵抗を入れるが、3V用ブザーには抵抗を入れない』こと！（全6本）",
        pins: [
            { id: "bat_pos", x: 105, y: 140, label: "電池 ＋ (3V)", color: "#ef4444" },
            { id: "bat_neg", x: 105, y: 310, label: "電池 －", color: "#3b82f6" },
            { id: "sw_in",   x: 205, y: 140, label: "スイッチ入口", color: "#10b981" },
            { id: "sw_out",  x: 300, y: 140, label: "スイッチ出口", color: "#10b981" },
            { id: "res_in",  x: 375, y: 100, label: "抵抗 入口", color: "#f59e0b" },
            { id: "res_out", x: 465, y: 100, label: "抵抗 出口", color: "#f59e0b" },
            { id: "led_pos", x: 525, y: 135, label: "LED ＋", color: "#ef4444" },
            { id: "led_neg", x: 525, y: 215, label: "LED －", color: "#3b82f6" },
            { id: "buz_pos", x: 430, y: 265, label: "ブザー ＋(赤)", color: "#ef4444" },
            { id: "buz_neg", x: 430, y: 365, label: "ブザー －(黒)", color: "#3b82f6" }
        ],
        drawParts: (isLit, swOn) => `
            <!-- 単3電池2本 -->
            <rect x="35" y="150" width="50" height="145" rx="6" fill="#1e293b" stroke="#475569" stroke-width="3"/>
            <rect x="50" y="140" width="20" height="10" fill="#94a3b8"/>
            <text x="60" y="225" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="bold">単3×2</text>

            <!-- メインスイッチ -->
            <g id="interactiveSwitch" style="cursor: pointer;">
                <rect x="212" y="84" width="80" height="36" rx="8" fill="${swOn ? '#10b981' : '#64748b'}" stroke="#ffffff" stroke-width="2"/>
                <circle cx="${swOn ? 272 : 232}" cy="102" r="13" fill="#ffffff"/>
                <text x="252" y="72" text-anchor="middle" font-size="12" font-weight="bold" fill="#065f46">
                    スイッチ：${swOn ? "ON" : "OFF"}
                </text>
            </g>

            <!-- 抵抗（LED用） -->
            <rect x="382" y="86" width="76" height="26" rx="7" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
            <line x1="400" y1="86" x2="400" y2="112" stroke="#b91c1c" stroke-width="4"/>
            <line x1="420" y1="86" x2="420" y2="112" stroke="#1d4ed8" stroke-width="4"/>
            <line x1="440" y1="86" x2="440" y2="112" stroke="#b45309" stroke-width="4"/>
            <text x="420" y="76" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">抵抗（LED用）</text>

            <!-- LED発光＆本体 -->
            ${isLit ? `<circle cx="555" cy="175" r="65" fill="url(#ledGlow)"/>` : ""}
            <path d="M 535 190 L 535 160 A 20 20 0 0 1 575 160 L 575 190 Z"
                  fill="${isLit ? "#fef08a" : "#ffffff"}" stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="3"/>
            <text x="555" y="208" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">LED</text>

            <!-- 音波エフェクト -->
            ${isLit ? `
                <circle cx="485" cy="315" r="52" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="6 5"/>
                <circle cx="485" cy="315" r="66" fill="none" stroke="#f97316" stroke-width="2" stroke-dasharray="5 6"/>
            ` : ""}

            <!-- 電子ブザー -->
            <circle cx="485" cy="315" r="36" fill="#1e293b" stroke="${isLit ? '#ef4444' : '#64748b'}" stroke-width="4"/>
            <circle cx="485" cy="315" r="11" fill="#475569"/>
            <text x="485" y="368" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">電子ブザー</text>
        `,
        checkCircuit: (wires, swOn) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));

            if (hasWire("bat_pos", "led_pos") || hasWire("sw_out", "led_pos") || hasWire("sw_in", "led_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔥",
                    msg: "LEDの前には必ず『抵抗』を入れよう！抵抗なしでつなぐとLEDが壊れます。"
                };
            }

            if (hasWire("res_out", "buz_pos") || hasWire("res_in", "buz_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔇",
                    msg: "3V用電子ブザーは抵抗を通すと電圧が足りず鳴りません！スイッチ出口から直接ブザー＋へつなごう。"
                };
            }

            if (hasWire("bat_pos", "led_neg") || hasWire("bat_pos", "buz_neg") ||
                hasWire("bat_neg", "led_pos") || hasWire("bat_neg", "buz_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚠️",
                    msg: "プラスとマイナスが逆になっています！LEDとブザーの－（青）は電池－へつなごう。"
                };
            }

            const batToSw = hasWire("bat_pos", "sw_in") || hasWire("bat_pos", "sw_out");
            const swOutPin = hasWire("bat_pos", "sw_in") ? "sw_out" : "sw_in";

            const ledPlus = (hasWire(swOutPin, "res_in") && hasWire("res_out", "led_pos")) ||
                            (hasWire(swOutPin, "res_out") && hasWire("res_in", "led_pos"));
            const ledOk = batToSw && ledPlus && hasWire("bat_neg", "led_neg");
            const buzOk = batToSw && hasWire(swOutPin, "buz_pos") && hasWire("bat_neg", "buz_neg");

            if (ledOk && buzOk) {
                if (swOn) {
                    return {
                        lit: true,
                        isBuzzer: true,
                        type: "success",
                        icon: "🚨",
                        msg: "大成功！光と音のハイブリッド防災機が完成しました！スイッチをタップしてON/OFFを切り替えられます。"
                    };
                } else {
                    return {
                        lit: false,
                        type: "success",
                        icon: "🔋",
                        msg: "回路は完璧です！スイッチがOFFになっているので、タップしてONにすると光と音が同時に作動します！"
                    };
                }
            }

            if (ledOk || buzOk) {
                return {
                    lit: false,
                    type: "normal",
                    icon: "💡",
                    msg: ledOk
                        ? "LEDの配線はOK！次は『スイッチ出口 → ブザー＋』と『電池－ → ブザー－』をつなごう！"
                        : "ブザーの配線はOK！次は『スイッチ出口 → 抵抗 → LED＋』と『電池－ → LED－』をつなごう！"
                };
            }

            return {
                lit: false,
                type: "normal",
                icon: "🔧",
                msg: "『電池＋ → スイッチ』のあと、LED側（抵抗あり）とブザー側（抵抗なし）の2つに分岐させよう！"
            };
        }
    },

    8: {
        tabLabel: "応用4：Wスイッチ警報機",
        subtitle: "STAGE 8 / どちらを押しても鳴るOR（オア）回路！",
        title: "2箇所で鳴らせる！Wスイッチ救助ブザー",
        parts: [
            "単3乾電池 × 2本（3V）",
            "スイッチ × 2個（玄関用・寝室用）",
            "電子ブザー（3V用） × 1個"
        ],
        howto: "災害時や防犯で『スイッチ1とスイッチ2のどちらをONにしてもブザーが鳴る』回路を作ろう！2つのスイッチを並列につなぐのがカギです。（全6本・完成後は両方のスイッチをタップして実験しよう！）",
        pins: [
            { id: "bat_pos", x: 105, y: 150, label: "電池 ＋ (3V)", color: "#ef4444" },
            { id: "bat_neg", x: 105, y: 310, label: "電池 －", color: "#3b82f6" },
            { id: "sw1_in",  x: 225, y: 115, label: "SW1 入口", color: "#10b981" },
            { id: "sw1_out", x: 345, y: 115, label: "SW1 出口", color: "#10b981" },
            { id: "sw2_in",  x: 225, y: 235, label: "SW2 入口", color: "#10b981" },
            { id: "sw2_out", x: 345, y: 235, label: "SW2 出口", color: "#10b981" },
            { id: "buz_pos", x: 465, y: 175, label: "ブザー ＋(赤)", color: "#ef4444" },
            { id: "buz_neg", x: 465, y: 310, label: "ブザー －(黒)", color: "#3b82f6" }
        ],
        drawParts: (isLit, swOn, sw2On) => `
            <!-- 単3電池2本 -->
            <rect x="35" y="155" width="50" height="145" rx="6" fill="#1e293b" stroke="#475569" stroke-width="3"/>
            <rect x="50" y="145" width="20" height="10" fill="#94a3b8"/>
            <text x="60" y="230" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="bold">単3×2</text>

            <!-- スイッチ1（上） -->
            <g id="interactiveSwitch" style="cursor: pointer;">
                <rect x="245" y="64" width="80" height="34" rx="8" fill="${swOn ? '#10b981' : '#64748b'}" stroke="#ffffff" stroke-width="2"/>
                <circle cx="${swOn ? 305 : 265}" cy="81" r="12" fill="#ffffff"/>
                <text x="285" y="54" text-anchor="middle" font-size="11" font-weight="bold" fill="#065f46">
                    SW1（玄関）：${swOn ? "ON" : "OFF"}
                </text>
            </g>

            <!-- スイッチ2（下） -->
            <g id="interactiveSwitch2" style="cursor: pointer;">
                <rect x="245" y="184" width="80" height="34" rx="8" fill="${sw2On ? '#10b981' : '#64748b'}" stroke="#ffffff" stroke-width="2"/>
                <circle cx="${sw2On ? 305 : 265}" cy="201" r="12" fill="#ffffff"/>
                <text x="285" y="174" text-anchor="middle" font-size="11" font-weight="bold" fill="#065f46">
                    SW2（寝室）：${sw2On ? "ON" : "OFF"}
                </text>
            </g>

            <!-- 音波エフェクト -->
            ${isLit ? `
                <circle cx="520" cy="240" r="60" fill="none" stroke="#ef4444" stroke-width="4" stroke-dasharray="8 6"/>
                <circle cx="520" cy="240" r="76" fill="none" stroke="#f97316" stroke-width="3" stroke-dasharray="6 8"/>
            ` : ""}

            <!-- 電子ブザー -->
            <circle cx="520" cy="240" r="42" fill="#1e293b" stroke="${isLit ? '#ef4444' : '#64748b'}" stroke-width="4"/>
            <circle cx="520" cy="240" r="13" fill="#475569"/>
            <text x="520" y="302" text-anchor="middle" font-size="13" font-weight="bold" fill="#334155">電子ブザー</text>
        `,
        checkCircuit: (wires, swOn, sw2On) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));

            if (hasWire("bat_pos", "buz_neg") || hasWire("bat_neg", "buz_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚠️",
                    msg: "向きが逆です！電子ブザーの『＋（赤）』をスイッチ側へ、『－（黒）』を電池－へつなごう。"
                };
            }

            // SW1ルート（電池＋ → SW1 → ブザー＋）
            const sw1Route = (hasWire("bat_pos", "sw1_in") && hasWire("sw1_out", "buz_pos")) ||
                             (hasWire("bat_pos", "sw1_out") && hasWire("sw1_in", "buz_pos"));
            // SW2ルート（電池＋ → SW2 → ブザー＋）
            const sw2Route = (hasWire("bat_pos", "sw2_in") && hasWire("sw2_out", "buz_pos")) ||
                             (hasWire("bat_pos", "sw2_out") && hasWire("sw2_in", "buz_pos"));
            // マイナスルート
            const minusOk = hasWire("bat_neg", "buz_neg");

            // 直列（SW1 → SW2）につないでしまった場合の専用ヒント
            const isSeries = hasWire("sw1_out", "sw2_in") || hasWire("sw1_out", "sw2_out") ||
                             hasWire("sw1_in", "sw2_in") || hasWire("sw1_in", "sw2_out");
            if (isSeries && !(sw1Route && sw2Route)) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔗",
                    msg: "それは『直列（AND回路）』です！直列だと両方ONにしないと鳴りません。どちらでも鳴るように2つのスイッチを『並列』につなごう！"
                };
            }

            if (sw1Route && sw2Route && minusOk) {
                const anyOn = swOn || sw2On;
                if (anyOn) {
                    return {
                        lit: true,
                        isBuzzer: true,
                        type: "success",
                        icon: "🏆",
                        msg: "全ステージ制覇おめでとう！OR（オア）回路が完成しました！SW1とSW2をタップして、片方だけでも鳴ることを確かめてみよう！"
                    };
                } else {
                    return {
                        lit: false,
                        type: "success",
                        icon: "🔇",
                        msg: "回路は完璧です！現在SW1・SW2ともにOFFです。どちらか片方をタップしてONにするとブザーが鳴ります！"
                    };
                }
            }

            return {
                lit: false,
                type: "normal",
                icon: "📢",
                msg: "『電池＋』から『SW1』と『SW2』の2つに分けてつなぎ、それぞれの出口を『ブザー＋』へ合流させよう！"
            };
        }
    },

        9: {
        tabLabel: "実験1：コンデンサ蓄電灯",
        subtitle: "STAGE 9 / 電池を外しても光る！電気を貯める実験",
        title: "電気を貯める！コンデンサ蓄電非常灯",
        parts: [
            "単3乾電池 × 2本（3V）",
            "スイッチ × 2個（SW1：充電用 / SW2：点灯用）",
            "大容量コンデンサ（電気を貯める部品） × 1個",
            "抵抗（100Ω〜220Ω） × 1個 ＆ LED × 1個"
        ],
        howto: "コンデンサは『電気を貯めるミニタンク』です。①『電池＋ → SW1 → コンデンサ＋』で充電し、②『コンデンサ＋ → SW2 → 抵抗 → LED＋』で電気を取り出そう！（マイナスはすべて電池－へ・全7本）",
        pins: [
            { id: "bat_pos", x: 95,  y: 135, label: "電池 ＋ (3V)", color: "#ef4444" },
            { id: "bat_neg", x: 95,  y: 335, label: "電池 －", color: "#3b82f6" },
            { id: "sw1_in",  x: 180, y: 135, label: "SW1 入口", color: "#10b981" },
            { id: "sw1_out", x: 265, y: 135, label: "SW1 出口", color: "#10b981" },
            { id: "cap_pos", x: 315, y: 185, label: "コンデンサ ＋", color: "#ef4444" },
            { id: "cap_neg", x: 315, y: 335, label: "コンデンサ －", color: "#3b82f6" },
            { id: "sw2_in",  x: 365, y: 135, label: "SW2 入口", color: "#10b981" },
            { id: "sw2_out", x: 445, y: 135, label: "SW2 出口", color: "#10b981" },
            { id: "res_in",  x: 475, y: 175, label: "抵抗 入口", color: "#f59e0b" },
            { id: "res_out", x: 475, y: 240, label: "抵抗 出口", color: "#f59e0b" },
            { id: "led_pos", x: 525, y: 265, label: "LED ＋", color: "#ef4444" },
            { id: "led_neg", x: 525, y: 335, label: "LED －", color: "#3b82f6" }
        ],
        drawParts: (isLit, swOn, sw2On) => `
            <!-- 単3電池2本 -->
            <rect x="30" y="150" width="46" height="165" rx="6" fill="#1e293b" stroke="#475569" stroke-width="3"/>
            <rect x="45" y="140" width="16" height="10" fill="#94a3b8"/>
            <text x="53" y="235" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="bold">単3×2</text>

            <!-- スイッチ1（充電用） -->
            <g id="interactiveSwitch" style="cursor: pointer;">
                <rect x="182" y="76" width="80" height="34" rx="8" fill="${swOn ? '#10b981' : '#64748b'}" stroke="#ffffff" stroke-width="2"/>
                <circle cx="${swOn ? 242 : 202}" cy="93" r="12" fill="#ffffff"/>
                <text x="222" y="64" text-anchor="middle" font-size="11" font-weight="bold" fill="#065f46">
                    SW1充電：${swOn ? "ON" : "OFF"}
                </text>
            </g>

            <!-- 大容量コンデンサ（中央の円筒パーツ） -->
            <rect x="285" y="200" width="60" height="115" rx="10" fill="#0f172a" stroke="${swOn ? '#38bdf8' : '#64748b'}" stroke-width="3"/>
            <rect x="285" y="200" width="60" height="22" rx="6" fill="#94a3b8"/>
            <text x="315" y="252" text-anchor="middle" font-size="11" font-weight="bold" fill="#ffffff">コンデンサ</text>
            <text x="315" y="274" text-anchor="middle" font-size="11" font-weight="bold" fill="${swOn ? '#38bdf8' : '#facc15'}">
                ${swOn ? "⚡充電中！" : "🔋蓄電OK"}
            </text>

            <!-- スイッチ2（点灯用） -->
            <g id="interactiveSwitch2" style="cursor: pointer;">
                <rect x="365" y="76" width="80" height="34" rx="8" fill="${sw2On ? '#10b981' : '#64748b'}" stroke="#ffffff" stroke-width="2"/>
                <circle cx="${sw2On ? 425 : 385}" cy="93" r="12" fill="#ffffff"/>
                <text x="405" y="64" text-anchor="middle" font-size="11" font-weight="bold" fill="#065f46">
                    SW2点灯：${sw2On ? "ON" : "OFF"}
                </text>
            </g>

            <!-- 抵抗（縦配置） -->
            <rect x="462" y="182" width="26" height="50" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
            <line x1="462" y1="196" x2="488" y2="196" stroke="#b91c1c" stroke-width="4"/>
            <line x1="462" y1="208" x2="488" y2="208" stroke="#1d4ed8" stroke-width="4"/>
            <line x1="462" y1="220" x2="488" y2="220" stroke="#b45309" stroke-width="4"/>

            <!-- LED発光＆本体 -->
            ${isLit ? `<circle cx="560" cy="300" r="60" fill="url(#ledGlow)"/>` : ""}
            <path d="M 542 315 L 542 285 A 18 18 0 0 1 578 285 L 578 315 Z"
                  fill="${isLit ? "#fef08a" : "#ffffff"}" stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="3"/>
            <text x="560" y="334" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">LED</text>
        `,
        checkCircuit: (wires, swOn, sw2On) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));

            // 逆接続チェック
            if (hasWire("bat_pos", "cap_neg") || hasWire("sw1_out", "cap_neg") ||
                hasWire("cap_pos", "led_neg") || hasWire("bat_pos", "led_neg")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚠️",
                    msg: "極性が逆です！コンデンサもLEDも『＋（赤）』同士をつなぎ、『－（青）』はすべて電池－へつなごう！"
                };
            }

            // 抵抗なし直結チェック
            if (hasWire("cap_pos", "led_pos") || hasWire("sw2_out", "led_pos") || hasWire("sw2_in", "led_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔥",
                    msg: "コンデンサからLEDへ直接つなぐと強い電気が一気に流れて壊れます！必ず『抵抗』を通そう。"
                };
            }

            // 充電回路（電池＋ → SW1 → コンデンサ＋ かつ 電池－ → コンデンサ－）
            const chargePlus = (hasWire("bat_pos", "sw1_in") && hasWire("sw1_out", "cap_pos")) ||
                               (hasWire("bat_pos", "sw1_out") && hasWire("sw1_in", "cap_pos"));
            const chargeOk = chargePlus && hasWire("bat_neg", "cap_neg");

            // 放電・点灯回路（コンデンサ＋ → SW2 → 抵抗 → LED＋ かつ 電池－(GND) → LED－）
            const sw2ToRes = (hasWire("cap_pos", "sw2_in") && (hasWire("sw2_out", "res_in") || hasWire("sw2_out", "res_out"))) ||
                             (hasWire("cap_pos", "sw2_out") && (hasWire("sw2_in", "res_in") || hasWire("sw2_in", "res_out")));
            const resToLed = hasWire("res_out", "led_pos") || hasWire("res_in", "led_pos");
            const minusLed = hasWire("bat_neg", "led_neg") || hasWire("cap_neg", "led_neg");
            const dischargeOk = sw2ToRes && resToLed && minusLed;

            if (chargeOk && dischargeOk) {
                if (sw2On && !swOn) {
                    return {
                        lit: true,
                        type: "success",
                        icon: "🎉",
                        msg: "大成功！SW1（電池）をOFFにしても、コンデンサに貯めた電気だけでLEDが光っています！停電時の誘導灯と同じ仕組みです。"
                    };
                } else if (sw2On && swOn) {
                    return {
                        lit: true,
                        type: "success",
                        icon: "⚡",
                        msg: "配線完璧！今は電池から直接光っています。上の『SW1充電』をタップしてOFFにしてみよう！電池を切っても光り続けます！"
                    };
                } else {
                    return {
                        lit: false,
                        type: "success",
                        icon: "🔋",
                        msg: "回路は完璧です！上の『SW2点灯』をタップしてONにすると、コンデンサの電気でLEDが光ります！"
                    };
                }
            }

            if (chargeOk) {
                return {
                    lit: false,
                    type: "normal",
                    icon: "🔋",
                    msg: "充電回路はOK！次は『コンデンサ＋ → SW2 → 抵抗 → LED＋』と『コンデンサ－ → LED－』で点灯ルートをつなごう！"
                };
            }

            return {
                lit: false,
                type: "normal",
                icon: "🔧",
                msg: "まず前半の充電ルート『電池＋ → SW1 → コンデンサ＋』と『電池－ → コンデンサ－』をつないでみよう！"
            };
        }
    },

        10: {
        tabLabel: "防災2：大雨・浸水アラーム",
        subtitle: "STAGE 10 / 水が電気を通す性質を使った防災センサー！",
        title: "大雨を察知！水センサー浸水アラーム",
        parts: [
            "単3乾電池 × 2本（3V）",
            "水センサー（2本の金属棒・アルミホイル等） × 1組",
            "電子ブザー（3V用） × 1個"
        ],
        howto: "普段の空気は電気を通しませんが、水道水や雨水（不純物を含む水）は電気を通します！『電池＋ → 水センサー → ブザー＋(赤)』と『電池－ → ブザー－(黒)』をつなぎ、上のボタンで水をかけて実験しよう！（全3本）",
        pins: [
            { id: "bat_pos", x: 135, y: 145, label: "電池 ＋ (3V)", color: "#ef4444" },
            { id: "bat_neg", x: 135, y: 310, label: "電池 －", color: "#3b82f6" },
            { id: "wat_in",  x: 240, y: 155, label: "センサー入口", color: "#0284c7" },
            { id: "wat_out", x: 370, y: 155, label: "センサー出口", color: "#0284c7" },
            { id: "buz_pos", x: 465, y: 165, label: "ブザー ＋(赤)", color: "#ef4444" },
            { id: "buz_neg", x: 465, y: 310, label: "ブザー －(黒)", color: "#3b82f6" }
        ],
        drawParts: (isLit, swOn) => `
            <!-- 単3電池2本（左に少し寄せて文字との重なりを解消） -->
            <rect x="35" y="155" width="48" height="145" rx="6" fill="#1e293b" stroke="#475569" stroke-width="3"/>
            <rect x="50" y="145" width="18" height="10" fill="#94a3b8"/>
            <text x="59" y="230" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="bold">単3×2</text>

            <!-- 水センサー＆天候テストボタン -->
            <g id="interactiveSwitch" style="cursor: pointer;">
                <rect x="245" y="34" width="120" height="34" rx="8" fill="${swOn ? '#0284c7' : '#64748b'}" stroke="#ffffff" stroke-width="2"/>
                <text x="305" y="56" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">
                    ${swOn ? "💧 浸水（水あり）" : "☀️ 晴れ（乾燥）"}
                </text>
            </g>

            <!-- 状態説明テキスト（容器の上に配置して下の文字と被らないようにする） -->
            <text x="305" y="88" text-anchor="middle" font-size="11" font-weight="bold" fill="#0369a1">
                ${swOn ? "水が2本の棒をつなぐ！" : "すき間（空気は通電しない）"}
            </text>

            <!-- 水センサー容器＆電極棒 -->
            <rect x="260" y="98" width="90" height="58" rx="6" fill="${swOn ? '#bae6fd' : '#f1f5f9'}" stroke="#0284c7" stroke-width="2"/>
            <line x1="285" y1="98" x2="285" y2="142" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
            <line x1="325" y1="98" x2="325" y2="142" stroke="#475569" stroke-width="5" stroke-linecap="round"/>

            <!-- 音波エフェクト -->
            ${isLit ? `
                <circle cx="515" cy="235" r="62" fill="none" stroke="#ef4444" stroke-width="4" stroke-dasharray="8 6"/>
                <circle cx="515" cy="235" r="78" fill="none" stroke="#f97316" stroke-width="3" stroke-dasharray="6 8"/>
            ` : ""}

            <!-- 電子ブザー -->
            <circle cx="515" cy="235" r="42" fill="#1e293b" stroke="${isLit ? '#ef4444' : '#64748b'}" stroke-width="4"/>
            <circle cx="515" cy="235" r="13" fill="#475569"/>
            <text x="515" y="298" text-anchor="middle" font-size="13" font-weight="bold" fill="#334155">電子ブザー</text>
        `,

        checkCircuit: (wires, swOn) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));

            if (hasWire("bat_pos", "buz_neg") || hasWire("wat_out", "buz_neg") || hasWire("bat_neg", "buz_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚠️",
                    msg: "向きが逆です！電子ブザーの『＋（赤）』をセンサー側へ、『－（黒）』を電池－へつなごう。"
                };
            }

            if (hasWire("wat_in", "wat_out")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔗",
                    msg: "センサーの入口と出口を線で直結すると、晴れている時もずっと鳴り続けてしまいます！水でつながるように空けておこう。"
                };
            }

            const plusOk = (hasWire("bat_pos", "wat_in") && hasWire("wat_out", "buz_pos")) ||
                           (hasWire("bat_pos", "wat_out") && hasWire("wat_in", "buz_pos"));
            const minusOk = hasWire("bat_neg", "buz_neg");

            if (plusOk && minusOk) {
                if (swOn) {
                    return {
                        lit: true,
                        isBuzzer: true,
                        type: "success",
                        icon: "🚨",
                        msg: "大成功！浸水を察知してブザーが鳴りました！上の『💧 浸水』ボタンをタップして『☀️ 晴れ』に戻すと音が止まります。"
                    };
                } else {
                    return {
                        lit: false,
                        type: "success",
                        icon: "☀️",
                        msg: "回路は完璧です！今は晴れていて待機中です。上の『☀️ 晴れ（乾燥）』ボタンをタップして水をかけてみよう！"
                    };
                }
            }

            return {
                lit: false,
                type: "normal",
                icon: "💧",
                msg: "『電池＋ → 水センサー → ブザー＋(赤)』と『電池－ → ブザー－(黒)』の3本をつないでみよう！"
            };
        }
    },

        11: {
        tabLabel: "防災3：自動ナイトライト",
        subtitle: "STAGE 11 / 暗くなると自動で光る光センサー回路！",
        title: "停電・夜間を感知！自動ナイトライト",
        parts: [
            "単3乾電池 × 2本（3V）",
            "光センサーユニット（CdSセル・自動点灯） × 1個",
            "抵抗（100Ω〜220Ω） × 1個",
            "LED × 1個"
        ],
        howto: "公園の街灯や廊下の非常灯と同じ仕組みです！『電池＋ → 光センサー → 抵抗 → LED＋』と『電池－ → LED－』をつなぎ、上のボタンで『夜間（暗い）』に切り替えてみよう！（全4本）",
        pins: [
            { id: "bat_pos", x: 120, y: 155, label: "電池 ＋ (3V)", color: "#ef4444" },
            { id: "bat_neg", x: 120, y: 315, label: "電池 －", color: "#3b82f6" },
            { id: "sns_in",  x: 220, y: 155, label: "センサー入口", color: "#8b5cf6" },
            { id: "sns_out", x: 320, y: 155, label: "センサー出口", color: "#8b5cf6" },
            { id: "res_in",  x: 385, y: 155, label: "抵抗 入口", color: "#f59e0b" },
            { id: "res_out", x: 470, y: 155, label: "抵抗 出口", color: "#f59e0b" },
            { id: "led_pos", x: 525, y: 195, label: "LED ＋", color: "#ef4444" },
            { id: "led_neg", x: 525, y: 315, label: "LED －", color: "#3b82f6" }
        ],
        drawParts: (isLit, swOn) => `
            <!-- 夜間モード時の背景暗転エフェクト -->
            ${swOn ? `<rect x="10" y="10" width="580" height="400" rx="10" fill="#0f172a" opacity="0.16"/>` : ""}

            <!-- 単3電池2本 -->
            <rect x="35" y="160" width="48" height="145" rx="6" fill="#1e293b" stroke="#475569" stroke-width="3"/>
            <rect x="50" y="150" width="18" height="10" fill="#94a3b8"/>
            <text x="59" y="235" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="bold">単3×2</text>

            <!-- 昼・夜 切り替えボタン -->
            <g id="interactiveSwitch" style="cursor: pointer;">
                <rect x="200" y="34" width="140" height="34" rx="8" fill="${swOn ? '#312e81' : '#f59e0b'}" stroke="#ffffff" stroke-width="2"/>
                <text x="270" y="56" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">
                    ${swOn ? "🌙 夜間・停電（暗い）" : "☀️ 昼間（明るい）"}
                </text>
            </g>

            <!-- 状態説明テキスト -->
            <text x="270" y="88" text-anchor="middle" font-size="11" font-weight="bold" fill="#4c1d95">
                ${swOn ? "暗さを感知して自動ON！" : "明るいため電気をストップ中"}
            </text>

            <!-- 光センサー本体（ギザギザ模様のCdSセル風） -->
            <rect x="232" y="102" width="76" height="46" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/>
            <path d="M 246 116 L 294 116 L 246 125 L 294 125 L 246 134 L 294 134" fill="none" stroke="#7c3aed" stroke-width="2.5"/>

            <!-- 抵抗 -->
            <rect x="392" y="141" width="70" height="26" rx="7" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
            <line x1="410" y1="141" x2="410" y2="167" stroke="#b91c1c" stroke-width="4"/>
            <line x1="427" y1="141" x2="427" y2="167" stroke="#1d4ed8" stroke-width="4"/>
            <line x1="444" y1="141" x2="444" y2="167" stroke="#b45309" stroke-width="4"/>
            <text x="427" y="130" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">抵抗</text>

            <!-- LED発光＆本体 -->
            ${isLit ? `<circle cx="555" cy="255" r="75" fill="url(#ledGlow)"/>` : ""}
            <path d="M 535 272 L 535 240 A 20 20 0 0 1 575 240 L 575 272 Z"
                  fill="${isLit ? "#fef08a" : "#ffffff"}" stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="3"/>
            <rect x="531" y="272" width="48" height="8" rx="3" fill="#94a3b8"/>
            <text x="555" y="298" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">LED</text>
        `,
        checkCircuit: (wires, swOn) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));

            if (hasWire("bat_pos", "led_pos") || hasWire("sns_out", "led_pos") || hasWire("sns_in", "led_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔥",
                    msg: "LEDの前には必ず『抵抗』を入れよう！抵抗なしでつなぐとLEDが壊れます。"
                };
            }

            if (hasWire("bat_pos", "led_neg") || hasWire("res_out", "led_neg") || hasWire("bat_neg", "led_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚠️",
                    msg: "プラスとマイナスが逆になっています！LEDの＋側を抵抗へ、－側を電池の－へつなごう。"
                };
            }

            const batToSns = hasWire("bat_pos", "sns_in") || hasWire("bat_pos", "sns_out");
            const snsOutPin = hasWire("bat_pos", "sns_in") ? "sns_out" : "sns_in";
            const snsToRes = hasWire(snsOutPin, "res_in") || hasWire(snsOutPin, "res_out");
            const resToLed = hasWire("res_out", "led_pos") || hasWire("res_in", "led_pos");
            const minusOk = hasWire("bat_neg", "led_neg");

            if (batToSns && snsToRes && resToLed && minusOk) {
                if (swOn) {
                    return {
                        lit: true,
                        type: "success",
                        icon: "🌙",
                        msg: "大成功！夜や停電で暗くなると自動でつくナイトライトが完成しました！上のボタンで昼間にすると自動で消えて節電します。"
                    };
                } else {
                    return {
                        lit: false,
                        type: "success",
                        icon: "☀️",
                        msg: "回路は完璧です！今は『☀️ 昼間（明るい）』なので自動で消灯しています。上のボタンをタップして『🌙 夜間・停電』にしてみよう！"
                    };
                }
            }

            return {
                lit: false,
                type: "normal",
                icon: "💡",
                msg: "『電池＋ → 光センサー → 抵抗 → LED＋』と『電池－ → LED－』の4本をつないでみよう！"
            };
        }
    },

        12: {
        tabLabel: "応用5：抵抗の直列合成",
        subtitle: "STAGE 12 / 100Ωを2つ足して安全な200Ωを作ろう！",
        title: "手持ち部品で代用！抵抗の直列合成ライト",
        parts: [
            "単3乾電池 × 2本（3V）",
            "抵抗（100Ω） × 2個（※1個だけでは電気が強すぎる！）",
            "LED × 1個"
        ],
        howto: "安全な点灯には『200Ω』の抵抗が必要ですが、手元に『100Ω』しかありません。抵抗を2個『直列（1本道）』につなぐと抵抗値が足し算（100＋100＝200Ω）になります！2つの抵抗を順番に通してLEDを光らせよう！（全4本）",
        pins: [
            { id: "bat_pos",  x: 120, y: 145, label: "電池 ＋ (3V)", color: "#ef4444" },
            { id: "bat_neg",  x: 120, y: 315, label: "電池 －", color: "#3b82f6" },
            { id: "res1_in",  x: 215, y: 145, label: "抵抗1(100Ω)", color: "#f59e0b" },
            { id: "res1_out", x: 300, y: 145, label: "抵抗1 出口", color: "#f59e0b" },
            { id: "res2_in",  x: 365, y: 145, label: "抵抗2(100Ω)", color: "#f59e0b" },
            { id: "res2_out", x: 450, y: 145, label: "抵抗2 出口", color: "#f59e0b" },
            { id: "led_pos",  x: 515, y: 185, label: "LED ＋", color: "#ef4444" },
            { id: "led_neg",  x: 515, y: 315, label: "LED －", color: "#3b82f6" }
        ],
        drawParts: (isLit) => `
            <!-- 単3電池2本 -->
            <rect x="35" y="155" width="48" height="145" rx="6" fill="#1e293b" stroke="#475569" stroke-width="3"/>
            <rect x="50" y="145" width="18" height="10" fill="#94a3b8"/>
            <text x="59" y="230" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="bold">単3×2</text>

            <!-- 抵抗1（100Ω） -->
            <rect x="222" y="131" width="70" height="26" rx="7" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
            <line x1="240" y1="131" x2="240" y2="157" stroke="#92400e" stroke-width="4"/>
            <line x1="257" y1="131" x2="257" y2="157" stroke="#1e293b" stroke-width="4"/>
            <line x1="274" y1="131" x2="274" y2="157" stroke="#92400e" stroke-width="4"/>
            <text x="257" y="118" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">100Ω</text>

            <!-- 抵抗2（100Ω） -->
            <rect x="372" y="131" width="70" height="26" rx="7" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
            <line x1="390" y1="131" x2="390" y2="157" stroke="#92400e" stroke-width="4"/>
            <line x1="407" y1="131" x2="407" y2="157" stroke="#1e293b" stroke-width="4"/>
            <line x1="424" y1="131" x2="424" y2="157" stroke="#92400e" stroke-width="4"/>
            <text x="407" y="118" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">100Ω</text>

            <!-- 合成抵抗の表示バッジ -->
            <rect x="252" y="52" width="160" height="30" rx="15" fill="${isLit ? '#fef3c7' : '#f1f5f9'}" stroke="${isLit ? '#f59e0b' : '#cbd5e1'}" stroke-width="2"/>
            <text x="332" y="72" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400e">
                ${isLit ? "✨ 合計 200Ω（安全点灯！）" : "目標：合計 200Ω を作ろう"}
            </text>

            <!-- LED発光＆本体 -->
            ${isLit ? `<circle cx="550" cy="250" r="72" fill="url(#ledGlow)"/>` : ""}
            <path d="M 530 268 L 530 236 A 20 20 0 0 1 570 236 L 570 268 Z"
                  fill="${isLit ? "#fef08a" : "#ffffff"}" stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="3"/>
            <rect x="526" y="268" width="48" height="8" rx="3" fill="#94a3b8"/>
            <text x="550" y="294" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">LED</text>
        `,
        checkCircuit: (wires) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));

            // 抵抗ゼロ直結
            if (hasWire("bat_pos", "led_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔥",
                    msg: "抵抗なしで電池とLEDを直接つながないで！必ず2つの抵抗を通そう。"
                };
            }

            // 逆接続チェック
            if (hasWire("bat_pos", "led_neg") || hasWire("res1_out", "led_neg") ||
                hasWire("res2_out", "led_neg") || hasWire("bat_neg", "led_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚠️",
                    msg: "プラスとマイナスが逆です！LEDの＋（赤）は抵抗へ、－（青）は電池－へつなごう。"
                };
            }

            // 100Ωを1個しか通していない場合（例：電池＋ → 抵抗1 → LED＋）
            const onlyOneRes1 = (hasWire("bat_pos", "res1_in") || hasWire("bat_pos", "res1_out")) &&
                                (hasWire("res1_in", "led_pos") || hasWire("res1_out", "led_pos"));
            const onlyOneRes2 = (hasWire("bat_pos", "res2_in") || hasWire("bat_pos", "res2_out")) &&
                                (hasWire("res2_in", "led_pos") || hasWire("res2_out", "led_pos"));
            if (onlyOneRes1 || onlyOneRes2) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚡",
                    msg: "惜しい！それだと『100Ω』1個分しか効いていないため電気が強すぎます！もう1つの100Ωも直列につないで200Ωにしよう！"
                };
            }

            // 2個の抵抗が並列になっている場合
            const bothFromBat = (hasWire("bat_pos", "res1_in") || hasWire("bat_pos", "res1_out")) &&
                                (hasWire("bat_pos", "res2_in") || hasWire("bat_pos", "res2_out"));
            const bothToLed = (hasWire("res1_in", "led_pos") || hasWire("res1_out", "led_pos")) &&
                              (hasWire("res2_in", "led_pos") || hasWire("res2_out", "led_pos"));
            if (bothFromBat && bothToLed) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔀",
                    msg: "それは抵抗の『並列つなぎ（合計50Ω）』になり、かえって電気が流れすぎてしまいます！1本道（直列）につなごう！"
                };
            }

            // 正解判定：電池＋ → 抵抗1 → 抵抗2 → LED＋（順不同でもOK）
            const r1Pins = ["res1_in", "res1_out"];
            const r2Pins = ["res2_in", "res2_out"];

            const path1to2 = r1Pins.some(a => hasWire("bat_pos", a)) &&
                             r1Pins.some(b => r2Pins.some(c => hasWire(b, c))) &&
                             r2Pins.some(d => hasWire(d, "led_pos"));

            const path2to1 = r2Pins.some(a => hasWire("bat_pos", a)) &&
                             r2Pins.some(b => r1Pins.some(c => hasWire(b, c))) &&
                             r1Pins.some(d => hasWire(d, "led_pos"));

            const minusOk = hasWire("bat_neg", "led_neg");

            if ((path1to2 || path2to1) && minusOk) {
                return {
                    lit: true,
                    type: "success",
                    icon: "🎉",
                    msg: "大成功！100Ωの抵抗を2個直列につないで『200Ω』を作り出しました！手持ちの部品を組み合わせて代用する立派な電子工作テクニックです。"
                };
            }

            return {
                lit: false,
                type: "normal",
                icon: "🛡️",
                msg: "『電池＋ → 抵抗1(100Ω) → 抵抗2(100Ω) → LED＋』と『電池－ → LED－』の1本道をつないでみよう！"
            };
        }
    },

    13: {
        tabLabel: "高難度1：2段階調光ランタン",
        subtitle: "STAGE 13 / 電池直列＋バイパス回路で作る本格調光ライト！",
        title: "【高難度】通常＆超節電の2段階調光ランタン",
        parts: [
            "単3乾電池（1.5V） × 2本（バラバラの状態）",
            "スイッチ × 2個（SW1：メイン電源 / SW2：節電バイパス）",
            "抵抗（200Ω） × 2個 ＆ LED × 1個"
        ],
        howto: "①電池2本を直列(3V)にし、②『全体の＋ → SW1 → 抵抗1 → 抵抗2 → LED＋』の超節電ルート(400Ω)を作ろう！さらに③『抵抗1の出口 → SW2 → LED＋』のバイパス線をつなぐと、SW2がONのとき抵抗2を飛び越えて明るく光ります！（全9本）",
        pins: [
            { id: "b1_pos",   x: 75,  y: 95,  label: "電池1 ＋", color: "#ef4444" },
            { id: "b1_neg",   x: 75,  y: 215, label: "電池1 －", color: "#3b82f6" },
            { id: "b2_pos",   x: 75,  y: 265, label: "電池2 ＋", color: "#ef4444" },
            { id: "b2_neg",   x: 75,  y: 385, label: "電池2 －", color: "#3b82f6" },
            { id: "sw1_in",   x: 165, y: 120, label: "SW1 入口", color: "#10b981" },
            { id: "sw1_out",  x: 245, y: 120, label: "SW1 出口", color: "#10b981" },
            { id: "res1_in",  x: 295, y: 185, label: "抵抗1 入口", color: "#f59e0b" },
            { id: "res1_out", x: 385, y: 185, label: "抵抗1 出口", color: "#f59e0b" },
            { id: "sw2_in",   x: 365, y: 95,  label: "SW2 入口", color: "#10b981" },
            { id: "sw2_out",  x: 455, y: 95,  label: "SW2 出口", color: "#10b981" },
            { id: "res2_in",  x: 425, y: 255, label: "抵抗2 入口", color: "#f59e0b" },
            { id: "res2_out", x: 505, y: 255, label: "抵抗2 出口", color: "#f59e0b" },
            { id: "led_pos",  x: 545, y: 175, label: "LED ＋", color: "#ef4444" },
            { id: "led_neg",  x: 545, y: 345, label: "LED －", color: "#3b82f6" }
        ],
        drawParts: (isLit, swOn, sw2On) => `
            <!-- 単3電池1（上） -->
            <rect x="20" y="110" width="42" height="90" rx="5" fill="#1e293b" stroke="#475569" stroke-width="3"/>
            <rect x="33" y="102" width="16" height="8" fill="#94a3b8"/>
            <text x="41" y="158" text-anchor="middle" font-size="10" fill="#ffffff" font-weight="bold">電池1</text>

            <!-- 単3電池2（下） -->
            <rect x="20" y="280" width="42" height="90" rx="5" fill="#1e293b" stroke="#475569" stroke-width="3"/>
            <rect x="33" y="272" width="16" height="8" fill="#94a3b8"/>
            <text x="41" y="328" text-anchor="middle" font-size="10" fill="#ffffff" font-weight="bold">電池2</text>

            <!-- SW1（メイン電源） -->
            <g id="interactiveSwitch" style="cursor: pointer;">
                <rect x="165" y="62" width="80" height="34" rx="8" fill="${swOn ? '#10b981' : '#64748b'}" stroke="#ffffff" stroke-width="2"/>
                <circle cx="${swOn ? 225 : 185}" cy="79" r="12" fill="#ffffff"/>
                <text x="205" y="50" text-anchor="middle" font-size="11" font-weight="bold" fill="#065f46">
                    SW1電源：${swOn ? "ON" : "OFF"}
                </text>
            </g>

            <!-- SW2（明るさブースト切替） -->
            <g id="interactiveSwitch2" style="cursor: pointer;">
                <rect x="370" y="38" width="84" height="34" rx="8" fill="${sw2On ? '#f97316' : '#64748b'}" stroke="#ffffff" stroke-width="2"/>
                <circle cx="${sw2On ? 434 : 390}" cy="55" r="12" fill="#ffffff"/>
                <text x="412" y="26" text-anchor="middle" font-size="11" font-weight="bold" fill="#9a3412">
                    SW2強光：${sw2On ? "ON(強)" : "OFF(節電)"}
                </text>
            </g>

            <!-- 抵抗1（200Ω） -->
            <rect x="305" y="172" width="70" height="24" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>
            <text x="340" y="164" text-anchor="middle" font-size="10" font-weight="bold" fill="#92400e">抵抗1 (200Ω)</text>

            <!-- 抵抗2（200Ω） -->
            <rect x="432" y="242" width="66" height="24" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>
            <text x="465" y="234" text-anchor="middle" font-size="10" font-weight="bold" fill="#92400e">抵抗2 (200Ω)</text>

            <!-- LED発光（SW2がONなら大発光、OFFなら節電小発光） -->
            ${isLit ? `<circle cx="565" cy="255" r="${sw2On ? 85 : 45}" fill="url(#ledGlow)" opacity="${sw2On ? 1 : 0.65}"/>` : ""}
            <path d="M 548 272 L 548 242 A 17 17 0 0 1 582 242 L 582 272 Z"
                  fill="${isLit ? (sw2On ? '#fef08a' : '#fef9c3') : '#ffffff'}"
                  stroke="${isLit ? '#eab308' : '#64748b'}" stroke-width="3"/>
            <text x="565" y="294" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">LED</text>
        `,
        checkCircuit: (wires, swOn, sw2On) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));

            // 1. 電池直列チェック
            const seriesA = hasWire("b1_neg", "b2_pos") && !hasWire("b1_pos", "b2_neg");
            const seriesB = hasWire("b2_neg", "b1_pos") && !hasWire("b1_neg", "b2_pos");
            if (!seriesA && !seriesB) {
                return {
                    lit: false,
                    type: "normal",
                    icon: "🔋",
                    msg: "ステップ①：まずは『電池1の－』と『電池2の＋』をつないで3Vを作ろう！"
                };
            }

            const totalPos = seriesA ? "b1_pos" : "b2_pos";
            const totalNeg = seriesA ? "b2_neg" : "b1_neg";

            // 抵抗ゼロ直結の危険警告
            if (hasWire(totalPos, "led_pos") || hasWire("sw1_out", "led_pos") || hasWire("sw1_in", "led_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔥",
                    msg: "危険！抵抗1を通さずにLEDへつなぐと焼き切れます！必ず『抵抗1』を経由しよう。"
                };
            }

            // 2. メイン電源（totalPos → SW1 → 抵抗1）
            const toSw1 = hasWire(totalPos, "sw1_in") || hasWire(totalPos, "sw1_out");
            const sw1Exit = hasWire(totalPos, "sw1_in") ? "sw1_out" : "sw1_in";
            const sw1ToRes1 = hasWire(sw1Exit, "res1_in") || hasWire(sw1Exit, "res1_out");
            const res1Exit = hasWire(sw1Exit, "res1_in") ? "res1_out" : "res1_in";

            // 3. 超節電ルート（res1Exit → 抵抗2 → LED＋）
            const res1ToRes2 = hasWire(res1Exit, "res2_in") || hasWire(res1Exit, "res2_out");
            const res2Exit = hasWire(res1Exit, "res2_in") ? "res2_out" : "res2_in";
            const res2ToLed = hasWire(res2Exit, "led_pos");

            // 4. 強光バイパスルート（res1Exit → SW2 → LED＋）
            const res1ToSw2 = hasWire(res1Exit, "sw2_in") || hasWire(res1Exit, "sw2_out");
            const sw2Exit = hasWire(res1Exit, "sw2_in") ? "sw2_out" : "sw2_in";
            const sw2ToLed = hasWire(sw2Exit, "led_pos");

            // 5. マイナス帰還（totalNeg → LED－）
            const minusOk = hasWire(totalNeg, "led_neg");

            const baseEcoOk = toSw1 && sw1ToRes1 && res1ToRes2 && res2ToLed && minusOk;
            const bypassOk = res1ToSw2 && sw2ToLed;

            if (baseEcoOk && bypassOk) {
                if (!swOn) {
                    return {
                        lit: false,
                        type: "success",
                        icon: "🔋",
                        msg: "回路は完璧です！現在SW1（メイン電源）がOFFです。タップしてONにしよう！"
                    };
                }
                if (sw2On) {
                    return {
                        lit: true,
                        type: "success",
                        icon: "☀️",
                        msg: "【強光モード（200Ω）】バイパス回路で抵抗2を飛び越え、最大パワーで光っています！SW2をOFFにすると節電モードになります。"
                    };
                } else {
                    return {
                        lit: true,
                        type: "success",
                        icon: "🌙",
                        msg: "【超節電モード（400Ω）】抵抗1＋抵抗2の直列ルートで電池を節約しながら点灯中！SW2をONにすると強光モードに切り替わります。"
                    };
                }
            }

            if (baseEcoOk && !bypassOk) {
                return {
                    lit: false,
                    type: "normal",
                    icon: "🔀",
                    msg: "超節電ルート（400Ω）は完成！仕上げに『抵抗1の出口 → SW2 → LED＋』のバイパス線をつないで強光モードを作ろう！"
                };
            }

            return {
                lit: false,
                type: "normal",
                icon: "🧠",
                msg: "①電池直列(3V) → ②『電池＋ → SW1 → 抵抗1 → 抵抗2 → LED＋』と『電池－ → LED－』 → ③『抵抗1出口 → SW2 → LED＋』をつなごう！"
            };
        }
    },

        14: {
        tabLabel: "高難度2：2倍蓄電コンデンサ",
        subtitle: "STAGE 14 / 電池直列 ＋ コンデンサ2個並列で2倍長持ち！",
        title: "【高難度】2倍長持ち！Wコンデンサ蓄電灯",
        parts: [
            "単3乾電池（1.5V） × 2本（バラバラの状態）",
            "スイッチ × 2個（SW1：充電用 / SW2：点灯用）",
            "大容量コンデンサ × 2個（並列につないで容量2倍！）",
            "抵抗（200Ω） × 1個 ＆ LED × 1個"
        ],
        howto: "①電池2本を直列(3V)にし、②SW1を通して『コンデンサ1』と『コンデンサ2』の両方に並列充電しよう！③さらにコンデンサの＋側から『SW2 → 抵抗 → LED＋』へつなぎ、すべての－を電池－へ戻そう！（全10本）",
        pins: [
            { id: "b1_pos",    x: 65,  y: 95,  label: "電池1 ＋", color: "#ef4444" },
            { id: "b1_neg",    x: 65,  y: 215, label: "電池1 －", color: "#3b82f6" },
            { id: "b2_pos",    x: 65,  y: 265, label: "電池2 ＋", color: "#ef4444" },
            { id: "b2_neg",    x: 65,  y: 385, label: "電池2 －", color: "#3b82f6" },
            { id: "sw1_in",    x: 150, y: 115, label: "SW1 入口", color: "#10b981" },
            { id: "sw1_out",   x: 230, y: 115, label: "SW1 出口", color: "#10b981" },
            { id: "cap1_pos",  x: 265, y: 165, label: "コンデンサ1＋", color: "#ef4444" },
            { id: "cap1_neg",  x: 265, y: 245, label: "コンデンサ1－", color: "#3b82f6" },
            { id: "cap2_pos",  x: 265, y: 295, label: "コンデンサ2＋", color: "#ef4444" },
            { id: "cap2_neg",  x: 265, y: 375, label: "コンデンサ2－", color: "#3b82f6" },
            { id: "sw2_in",    x: 375, y: 115, label: "SW2 入口", color: "#10b981" },
            { id: "sw2_out",   x: 455, y: 115, label: "SW2 出口", color: "#10b981" },
            { id: "res_in",    x: 480, y: 160, label: "抵抗 入口", color: "#f59e0b" },
            { id: "res_out",   x: 480, y: 255, label: "抵抗 出口", color: "#f59e0b" },
            { id: "led_pos",   x: 540, y: 270, label: "LED ＋", color: "#ef4444" },
            { id: "led_neg",   x: 540, y: 360, label: "LED －", color: "#3b82f6" }
        ],
        drawParts: (isLit, swOn, sw2On) => `
            <!-- 単3電池1（上） -->
            <rect x="16" y="110" width="38" height="90" rx="5" fill="#1e293b" stroke="#475569" stroke-width="3"/>
            <rect x="27" y="102" width="16" height="8" fill="#94a3b8"/>
            <text x="35" y="158" text-anchor="middle" font-size="10" fill="#ffffff" font-weight="bold">電池1</text>

            <!-- 単3電池2（下） -->
            <rect x="16" y="280" width="38" height="90" rx="5" fill="#1e293b" stroke="#475569" stroke-width="3"/>
            <rect x="27" y="272" width="16" height="8" fill="#94a3b8"/>
            <text x="35" y="328" text-anchor="middle" font-size="10" fill="#ffffff" font-weight="bold">電池2</text>

            <!-- SW1（充電スイッチ） -->
            <g id="interactiveSwitch" style="cursor: pointer;">
                <rect x="150" y="58" width="80" height="32" rx="8" fill="${swOn ? '#10b981' : '#64748b'}" stroke="#ffffff" stroke-width="2"/>
                <circle cx="${swOn ? 210 : 170}" cy="74" r="11" fill="#ffffff"/>
                <text x="190" y="47" text-anchor="middle" font-size="11" font-weight="bold" fill="#065f46">
                    SW1充電：${swOn ? "ON" : "OFF"}
                </text>
            </g>

            <!-- コンデンサ1（右にずらして文字との重なりを解消） -->
            <rect x="308" y="168" width="52" height="68" rx="8" fill="#0f172a" stroke="${swOn ? '#38bdf8' : '#64748b'}" stroke-width="2.5"/>
            <text x="334" y="198" text-anchor="middle" font-size="10" font-weight="bold" fill="#ffffff">タンク1</text>
            <text x="334" y="216" text-anchor="middle" font-size="10" font-weight="bold" fill="${swOn ? '#38bdf8' : '#facc15'}">
                ${swOn ? "⚡充電" : "🔋OK"}
            </text>

            <!-- コンデンサ2（右にずらして文字との重なりを解消） -->
            <rect x="308" y="298" width="52" height="68" rx="8" fill="#0f172a" stroke="${swOn ? '#38bdf8' : '#64748b'}" stroke-width="2.5"/>
            <text x="334" y="328" text-anchor="middle" font-size="10" font-weight="bold" fill="#ffffff">タンク2</text>
            <text x="334" y="346" text-anchor="middle" font-size="10" font-weight="bold" fill="${swOn ? '#38bdf8' : '#facc15'}">
                ${swOn ? "⚡充電" : "🔋OK"}
            </text>

            <!-- SW2（点灯スイッチ） -->
            <g id="interactiveSwitch2" style="cursor: pointer;">
                <rect x="375" y="58" width="80" height="32" rx="8" fill="${sw2On ? '#10b981' : '#64748b'}" stroke="#ffffff" stroke-width="2"/>
                <circle cx="${sw2On ? 435 : 395}" cy="74" r="11" fill="#ffffff"/>
                <text x="415" y="47" text-anchor="middle" font-size="11" font-weight="bold" fill="#065f46">
                    SW2点灯：${sw2On ? "ON" : "OFF"}
                </text>
            </g>

            <!-- 抵抗（ピンの間に収まるよう高さを調整して文字との重なりを解消） -->
            <rect x="469" y="202" width="22" height="34" rx="5" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>
            <line x1="469" y1="211" x2="491" y2="211" stroke="#b91c1c" stroke-width="3"/>
            <line x1="469" y1="219" x2="491" y2="219" stroke="#1d4ed8" stroke-width="3"/>
            <line x1="469" y1="227" x2="491" y2="227" stroke="#b45309" stroke-width="3"/>

            <!-- LED発光＆本体 -->
            ${isLit ? `<circle cx="568" cy="312" r="62" fill="url(#ledGlow)"/>` : ""}
            <path d="M 551 329 L 551 299 A 17 17 0 0 1 585 299 L 585 329 Z"
                  fill="${isLit ? "#fef08a" : "#ffffff"}" stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="3"/>
            <text x="568" y="348" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">LED</text>
        `,

        checkCircuit: (wires, swOn, sw2On) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));

            // 1. 電池直列チェック
            const seriesA = hasWire("b1_neg", "b2_pos") && !hasWire("b1_pos", "b2_neg");
            const seriesB = hasWire("b2_neg", "b1_pos") && !hasWire("b1_neg", "b2_pos");
            if (!seriesA && !seriesB) {
                return {
                    lit: false,
                    type: "normal",
                    icon: "🔋",
                    msg: "ステップ①：まずは『電池1の－』と『電池2の＋』をつないで3Vを作ろう！"
                };
            }

            const totalPos = seriesA ? "b1_pos" : "b2_pos";
            const totalNeg = seriesA ? "b2_neg" : "b1_neg";

            // コンデンサ直列の誤配線チェック
            if (hasWire("cap1_neg", "cap2_pos") || hasWire("cap2_neg", "cap1_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⚠️",
                    msg: "コンデンサを直列につなぐと貯められる電気の容量が半分に減ってしまいます！2個を『並列（＋同士・－同士）』につなごう！"
                };
            }

            // 抵抗なしLED直結チェック
            if (hasWire("cap1_pos", "led_pos") || hasWire("cap2_pos", "led_pos") ||
                hasWire("sw2_out", "led_pos") || hasWire("sw2_in", "led_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔥",
                    msg: "危険！コンデンサからLEDへ直接つなぐと壊れます！必ず『抵抗』を通そう。"
                };
            }

            // 2. 充電ルート（totalPos → SW1 → cap1_pos ＆ cap2_pos）
            const toSw1 = hasWire(totalPos, "sw1_in") || hasWire(totalPos, "sw1_out");
            const sw1Exit = hasWire(totalPos, "sw1_in") ? "sw1_out" : "sw1_in";
            const cap1ChargePos = hasWire(sw1Exit, "cap1_pos") || (hasWire(sw1Exit, "cap2_pos") && hasWire("cap1_pos", "cap2_pos"));
            const cap2ChargePos = hasWire(sw1Exit, "cap2_pos") || (hasWire(sw1Exit, "cap1_pos") && hasWire("cap1_pos", "cap2_pos"));

            const cap1NegOk = hasWire(totalNeg, "cap1_neg") || (hasWire(totalNeg, "cap2_neg") && hasWire("cap1_neg", "cap2_neg"));
            const cap2NegOk = hasWire(totalNeg, "cap2_neg") || (hasWire(totalNeg, "cap1_neg") && hasWire("cap1_neg", "cap2_neg"));

            const chargeAllOk = toSw1 && cap1ChargePos && cap2ChargePos && cap1NegOk && cap2NegOk;

            // 3. 放電・点灯ルート（コンデンサ＋ → SW2 → 抵抗 → LED＋ かつ マイナス帰還 → LED－）
            const capToSw2 = hasWire("cap1_pos", "sw2_in") || hasWire("cap1_pos", "sw2_out") ||
                             hasWire("cap2_pos", "sw2_in") || hasWire("cap2_pos", "sw2_out");
            const sw2Exit = (hasWire("cap1_pos", "sw2_in") || hasWire("cap2_pos", "sw2_in")) ? "sw2_out" : "sw2_in";
            const sw2ToRes = hasWire(sw2Exit, "res_in") || hasWire(sw2Exit, "res_out");
            const resToLed = hasWire("res_in", "led_pos") || hasWire("res_out", "led_pos");
            const ledNegOk = hasWire(totalNeg, "led_neg") || hasWire("cap1_neg", "led_neg") || hasWire("cap2_neg", "led_neg");

            const dischargeOk = capToSw2 && sw2ToRes && resToLed && ledNegOk;

            if (chargeAllOk && dischargeOk) {
                if (sw2On && !swOn) {
                    return {
                        lit: true,
                        type: "success",
                        icon: "🏆",
                        msg: "見事クリア！電池を切り離しても、2倍容量の並列コンデンサでLEDが力強く光っています！超高難度回路を制覇しました！"
                    };
                } else if (sw2On && swOn) {
                    return {
                        lit: true,
                        type: "success",
                        icon: "⚡",
                        msg: "配線は完璧です！上の『SW1充電』をタップしてOFFにし、コンデンサ2個だけの電気で光るか確かめてみよう！"
                    };
                } else {
                    return {
                        lit: false,
                        type: "success",
                        icon: "🔋",
                        msg: "全10本の複雑な回路が完璧につながりました！上の『SW2点灯』をタップしてONにしてみよう！"
                    };
                }
            }

            if (chargeAllOk) {
                return {
                    lit: false,
                    type: "normal",
                    icon: "🔋",
                    msg: "電池の直列(3V)とコンデンサ2個の並列充電は完了！あとは『コンデンサ＋ → SW2 → 抵抗 → LED＋』と『マイナス → LED－』をつなごう！"
                };
            }

            return {
                lit: false,
                type: "normal",
                icon: "🧠",
                msg: "①電池を直列(3V)に → ②SW1からコンデンサ1・2の両方に並列充電（－もすべて接続） → ③SW2・抵抗を通ってLEDへ！"
            };
        }
    },

        15: {
        tabLabel: "最終難関：手回し発電防災灯",
        subtitle: "STAGE 15 / 逆流防止ダイオード＋コンデンサで作る本格防災ラジオライト！",
        title: "【最終問題】手回し発電＆逆流防止蓄電ライト",
        parts: [
            "手回し発電機（3V発電） × 1個",
            "逆流防止ダイオード（一方向弁） × 1個",
            "大容量コンデンサ × 1個",
            "点灯スイッチ（SW） × 1個 ＆ 抵抗（200Ω） × 1個 ＆ LED × 1個"
        ],
        howto: "①『発電機＋ → ダイオード入口(アノード) → ダイオード出口(カソード) → コンデンサ＋』で逆流を防ぎながら充電！②『コンデンサ＋ → スイッチ → 抵抗 → LED＋』で点灯ルートを作ろう！（すべての－は発電機－へ・全7本）",
        pins: [
            { id: "gen_pos", x: 115, y: 150, label: "発電機 ＋", color: "#ef4444" },
            { id: "gen_neg", x: 115, y: 315, label: "発電機 －", color: "#3b82f6" },
            { id: "dio_in",  x: 195, y: 150, label: "弁 入口(＋)", color: "#8b5cf6" },
            { id: "dio_out", x: 285, y: 150, label: "弁 出口(－)", color: "#8b5cf6" },
            { id: "cap_pos", x: 330, y: 205, label: "コンデンサ＋", color: "#ef4444" },
            { id: "cap_neg", x: 330, y: 315, label: "コンデンサ－", color: "#3b82f6" },
            { id: "sw_in",   x: 385, y: 150, label: "SW 入口", color: "#10b981" },
            { id: "sw_out",  x: 465, y: 150, label: "SW 出口", color: "#10b981" },
            { id: "res_in",  x: 495, y: 195, label: "抵抗 入口", color: "#f59e0b" },
            { id: "res_out", x: 495, y: 280, label: "抵抗 出口", color: "#f59e0b" },
            { id: "led_pos", x: 545, y: 270, label: "LED ＋", color: "#ef4444" },
            { id: "led_neg", x: 545, y: 355, label: "LED －", color: "#3b82f6" }
        ],
        drawParts: (isLit, swOn, sw2On) => `
            <!-- 手回し発電機（左） -->
            <circle cx="55" cy="230" r="36" fill="#1e293b" stroke="${swOn ? '#38bdf8' : '#64748b'}" stroke-width="3"/>
            <path d="M 55 230 L 82 205 L 92 215" fill="none" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>
            <text x="55" y="227" text-anchor="middle" font-size="10" font-weight="bold" fill="#ffffff">手回し</text>
            <text x="55" y="241" text-anchor="middle" font-size="10" font-weight="bold" fill="#38bdf8">発電機</text>

            <!-- 手回し発電切り替えボタン（左上） -->
            <g id="interactiveSwitch" style="cursor: pointer;">
                <rect x="20" y="55" width="135" height="34" rx="8" fill="${swOn ? '#0284c7' : '#64748b'}" stroke="#ffffff" stroke-width="2"/>
                <text x="87" y="77" text-anchor="middle" font-size="11" font-weight="bold" fill="#ffffff">
                    ${swOn ? "🌀 発電ハンドル回転中" : "🛑 発電ストップ"}
                </text>
            </g>

            <!-- 逆流防止ダイオード（矢印マーク付き） -->
            <rect x="205" y="136" width="70" height="26" rx="5" fill="#1e293b" stroke="#8b5cf6" stroke-width="2.5"/>
            <polygon points="228,142 228,156 246,149" fill="#c4b5fd"/>
            <line x1="248" y1="141" x2="248" y2="157" stroke="#ffffff" stroke-width="3"/>
            <text x="240" y="122" text-anchor="middle" font-size="10" font-weight="bold" fill="#5b21b6">逆流防止ダイオード</text>

            <!-- コンデンサ（中央下・文字の右側に配置） -->
            <rect x="372" y="210" width="54" height="90" rx="8" fill="#0f172a" stroke="${swOn ? '#38bdf8' : '#64748b'}" stroke-width="2.5"/>
            <text x="399" y="248" text-anchor="middle" font-size="10" font-weight="bold" fill="#ffffff">コンデンサ</text>
            <text x="399" y="270" text-anchor="middle" font-size="10" font-weight="bold" fill="${swOn ? '#38bdf8' : '#facc15'}">
                ${swOn ? "⚡蓄電中" : "🔋満タン"}
            </text>

            <!-- SW2（点灯スイッチ・右上） -->
            <g id="interactiveSwitch2" style="cursor: pointer;">
                <rect x="380" y="55" width="90" height="34" rx="8" fill="${sw2On ? '#10b981' : '#64748b'}" stroke="#ffffff" stroke-width="2"/>
                <circle cx="${sw2On ? 450 : 400}" cy="72" r="11" fill="#ffffff"/>
                <text x="425" y="43" text-anchor="middle" font-size="11" font-weight="bold" fill="#065f46">
                    SW点灯：${sw2On ? "ON" : "OFF"}
                </text>
            </g>

            <!-- 抵抗（縦配置） -->
            <rect x="484" y="228" width="22" height="32" rx="5" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>
            <line x1="484" y1="236" x2="506" y2="236" stroke="#b91c1c" stroke-width="3"/>
            <line x1="484" y1="244" x2="506" y2="244" stroke="#1d4ed8" stroke-width="3"/>
            <line x1="484" y1="252" x2="506" y2="252" stroke="#b45309" stroke-width="3"/>

            <!-- LED発光＆本体 -->
            ${isLit ? `<circle cx="570" cy="312" r="58" fill="url(#ledGlow)"/>` : ""}
            <path d="M 554 328 L 554 298 A 16 16 0 0 1 586 298 L 586 328 Z"
                  fill="${isLit ? "#fef08a" : "#ffffff"}" stroke="${isLit ? "#eab308" : "#64748b"}" stroke-width="3"/>
            <text x="570" y="346" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">LED</text>
        `,

        checkCircuit: (wires, swOn, sw2On) => {
            const hasWire = (a, b) => wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a));

            // 1. 逆流防止ダイオードを通さず直結してしまった場合
            if (hasWire("gen_pos", "cap_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔄",
                    msg: "危険！ダイオード（逆流防止弁）を通さないと、手を止めた瞬間にコンデンサの電気が発電機へ逆流して空っぽになります！"
                };
            }

            // 2. ダイオードの向きを逆につないでしまった場合
            if (hasWire("gen_pos", "dio_out") || hasWire("dio_in", "cap_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "⛔",
                    msg: "ダイオード（逆流防止弁）の向きが逆です！矢印の向きに合わせて『発電機＋ → 弁 入口(＋)』『弁 出口(－) → コンデンサ＋』へつなごう！"
                };
            }

            // 3. 抵抗なしLED直結チェック
            if (hasWire("cap_pos", "led_pos") || hasWire("sw_out", "led_pos") || hasWire("sw_in", "led_pos")) {
                return {
                    lit: false,
                    type: "error",
                    icon: "🔥",
                    msg: "危険！コンデンサからLEDへ直接つなぐと壊れます！必ず『抵抗』を通そう。"
                };
            }

            // 充電ルート（gen_pos → dio_in → dio_out → cap_pos かつ gen_neg → cap_neg）
            const chargeOk = hasWire("gen_pos", "dio_in") &&
                             hasWire("dio_out", "cap_pos") &&
                             hasWire("gen_neg", "cap_neg");

            // 点灯ルート（cap_pos → SW → 抵抗 → LED＋ かつ マイナス帰還 → LED－）
            const capToSw = hasWire("cap_pos", "sw_in") || hasWire("cap_pos", "sw_out");
            const swExit = hasWire("cap_pos", "sw_in") ? "sw_out" : "sw_in";
            const swToRes = hasWire(swExit, "res_in") || hasWire(swExit, "res_out");
            const resToLed = hasWire("res_in", "led_pos") || hasWire("res_out", "led_pos");
            const ledNegOk = hasWire("gen_neg", "led_neg") || hasWire("cap_neg", "led_neg");

            const dischargeOk = capToSw && swToRes && resToLed && ledNegOk;

            if (chargeOk && dischargeOk) {
                if (sw2On && !swOn) {
                    return {
                        lit: true,
                        type: "success",
                        icon: "👑",
                        msg: "全15ステージ完全制覇おめでとう！！手回し発電を止めても、逆流防止ダイオードが電気を守り、コンデンサの力だけでLEDが光っています！"
                    };
                } else if (sw2On && swOn) {
                    return {
                        lit: true,
                        type: "success",
                        icon: "🌀",
                        msg: "完璧な回路です！上の『🌀 発電ハンドル回転中』をタップして『🛑 発電ストップ』にしてみよう！逆流せず光り続けます！"
                    };
                } else {
                    return {
                        lit: false,
                        type: "success",
                        icon: "🔋",
                        msg: "回路は完璧です！右上の『SW点灯』をタップしてONにすると、貯めた電気でLEDが光ります！"
                    };
                }
            }

            if (chargeOk) {
                return {
                    lit: false,
                    type: "normal",
                    icon: "🔋",
                    msg: "手回し発電＋逆流防止の充電ルートは完璧！あとは『コンデンサ＋ → SW → 抵抗 → LED＋』と『マイナス → LED－』をつなごう！"
                };
            }

            return {
                lit: false,
                type: "normal",
                icon: "🌀",
                msg: "①『発電機＋ → 弁 入口(＋) → 弁 出口(－) → コンデンサ＋』と『発電機－ → コンデンサ－』で充電ルートを作ろう！"
            };
        }
    }

};