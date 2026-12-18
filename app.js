const STAGES = {
    1: {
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
            { id: "res_in",  x: 270, y: 130, label: "抵抗 入口", color: "#f59e0b" },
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
            { id: "sw_in",   x: 205, y: 120, label: "スイッチ入口", color: "#10b981" },
            { id: "sw_out",  x: 295, y: 120, label: "スイッチ出口", color: "#10b981" },
            { id: "res_in",  x: 365, y: 120, label: "抵抗 入口", color: "#f59e0b" },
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
        subtitle: "STAGE 4 / 並列つなぎで2倍の明るさ！",
        title: "2灯式！明るいツインLEDランタン",
        parts: [
            "単3乾電池 × 2本（3V）",
            "抵抗（100Ω〜220Ω） × 2個（LED1つにつき1個！）",
            "LED × 2個"
        ],
        howto: "1個のLEDでは暗いとき、2個のLEDを『並列（へいれつ）』につなぎます。ポイントは『LED1個ごとに抵抗を1個つける』こと！2つともピカッと光らせてみよう。",
        pins: [
            { id: "bat_pos",  x: 110, y: 150, label: "電池 ＋", color: "#ef4444" },
            { id: "bat_neg",  x: 110, y: 290, label: "電池 －", color: "#3b82f6" },
            { id: "res1_in",  x: 220, y: 110, label: "抵抗1 入口", color: "#f59e0b" },
            { id: "res1_out", x: 320, y: 110, label: "抵抗1 出口", color: "#f59e0b" },
            { id: "led1_pos", x: 430, y: 110, label: "LED1 ＋", color: "#ef4444" },
            { id: "led1_neg", x: 520, y: 150, label: "LED1 －", color: "#3b82f6" },
            { id: "res2_in",  x: 220, y: 240, label: "抵抗2 入口", color: "#f59e0b" },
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
            { id: "sw_in",   x: 245, y: 140, label: "スイッチ入口", color: "#10b981" },
            { id: "sw_out",  x: 355, y: 140, label: "スイッチ出口", color: "#10b981" },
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
    }

};
// ▼ 後半の構成部分（let currentStageId = 1; 以降）を以下に差し替え
let currentStageId = 1;
let wires = [];
let selectedPinId = null;
let sosInterval = null;
let switchOn = true; // 上級・防災ステージ用スイッチ状態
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

function updateStatusCard(type, icon, msg) {
    const card = document.getElementById("statusCard");
    card.className = "status-card" + (type !== "normal" ? ` ${type}` : "");
    document.getElementById("statusIcon").textContent = icon;
    document.getElementById("statusMessage").textContent = msg;
}

function renderBoard() {
    const stage = STAGES[currentStageId];
    const result = wires.length > 0 ? stage.checkCircuit(wires, switchOn) : { lit: false };
    controlBuzzerSound(Boolean(result.isBuzzer));

    if (wires.length > 0) {
        updateStatusCard(result.type, result.icon, result.msg);
    } else {
        updateStatusCard("normal", "💡", "右のボードの端子（●）を2つ順番にタップして、線でつないでみよう！（線はタップで消せます）");
    }

    // 1. 部品イラスト描画（スイッチ状態も渡す）
    const partsLayer = document.getElementById("partsLayer");
    partsLayer.innerHTML = stage.drawParts(result.lit, switchOn);

    // スイッチタップイベント登録
    const swEl = partsLayer.querySelector("#interactiveSwitch");
    if (swEl) {
        swEl.addEventListener("click", () => {
            switchOn = !switchOn;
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

const lanternScreen = document.getElementById("lanternScreen");
const modeWhiteBtn = document.getElementById("modeWhiteBtn");
const modeWarmBtn = document.getElementById("modeWarmBtn");
const modeSosBtn = document.getElementById("modeSosBtn");

document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const target = btn.dataset.stage;
        clearInterval(sosInterval);
        controlBuzzerSound(false); // タブ切り替え時にブザー音を必ず停止

        if (target === "lantern") {
            document.getElementById("craftWorkspace").style.display = "none";
            lanternScreen.style.display = "flex";
            lanternScreen.style.backgroundColor = "#ffffff";
            setActiveLanternBtn(modeWhiteBtn);
        } else {
            lanternScreen.style.display = "none";
            document.getElementById("craftWorkspace").style.display = "grid";
            loadStage(Number(target));
        }
    });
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

function setActiveLanternBtn(activeBtn) {
    document.querySelectorAll(".l-btn").forEach(b => b.classList.remove("active"));
    activeBtn.classList.add("active");
}

loadStage(1);
