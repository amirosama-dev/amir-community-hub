(function () {
  "use strict";

  const SHADOW_DATA = [
    {
      id: "sh1",
      audio: "audio/shadow_01.mp3",
      text: "Thank you for calling customer support. How may I assist you today?",
      tip: "Focus: Warm tone + crisp 't' in support & assist."
    },
    {
      id: "sh2",
      audio: "audio/shadow_02.mp3",
      text: "I completely understand your frustration, and I will personally look into this right away.",
      tip: "Focus: Sharp 'P' in personally (not 'bersonally')."
    },
    {
      id: "sh3",
      audio: "audio/shadow_03.mp3",
      text: "Could you please verify your full name and the email address linked to your account?",
      tip: "Focus: Pronounce '-ed' in 'linked' clearly."
    },
    {
      id: "sh4",
      audio: "audio/shadow_04.mp3",
      text: "Your refund has already been processed and should appear within three to five business days.",
      tip: "Focus: Clear '-ed' in 'processed' + crisp 'P' in appear."
    },
    {
      id: "sh5",
      audio: "audio/shadow_05.mp3",
      text: "Please stay on the line for a brief moment while I check the updated status of your order.",
      tip: "Focus: Smooth pacing — don't rush 'updated status'."
    },
    {
      id: "sh6",
      audio: "audio/shadow_06.mp3",
      text: "Is there anything else I can help you with before we wrap up our call today?",
      tip: "Focus: Rising polite intonation at the end."
    }
  ];

  const SPEAKING_TASKS = [
    {
      id: "sp1",
      title: "Task 1: Calm Down an Angry Customer (45s)",
      prompt: "A customer says: 'I've been waiting 10 days for my refund and nobody is helping me!' Respond naturally as a B2 agent.",
      hints: [
        "1) Apologize sincerely without making excuses.",
        "2) Reassure them you're taking personal ownership right now.",
        "3) Give a clear next step + timeframe (24–48 hours)."
      ]
    },
    {
      id: "sp2",
      title: "Task 2: Free Talk — Why Good Communication Matters (45s)",
      prompt: "Speak for 45 seconds without stopping for more than 2 seconds: Why is active listening more important than talking fast in customer service?",
      hints: [
        "1) Start with: 'From my perspective, active listening is key because...'",
        "2) Give 1 quick real-life example.",
        "3) Wrap up with: 'So overall, listening first solves problems faster.'"
      ]
    }
  ];

  const DIALOGUE_QS = [
    {
      q: "1. Why did the customer call Metro Wireless support?",
      opts: [
        "Her phone stopped connecting to Wi-Fi.",
        "She noticed an unfamiliar $25 charge on her monthly bill.",
        "She wanted to upgrade her monthly plan.",
        "She lost her SIM card while traveling."
      ],
      ans: 1,
      exp: "She says she noticed an extra charge of $25 that she doesn't recognize."
    },
    {
      q: "2. What caused the extra charge?",
      opts: [
        "She accidentally ordered a new phone.",
        "A roaming add-on was activated by mistake near the border.",
        "Her monthly plan price increased automatically.",
        "A late payment penalty from last month."
      ],
      ans: 1,
      exp: "David explains a roaming add-on was activated by mistake when she traveled near the border."
    },
    {
      q: "3. Why was David able to waive the entire $25 fee?",
      opts: [
        "Because she has been a VIP customer for 10 years.",
        "Because she didn't actually use any roaming data.",
        "Because his manager gave a holiday discount.",
        "Because she threatened to cancel her account."
      ],
      ans: 1,
      exp: "David says: 'Since you didn't use any roaming data, I can waive the entire $25 right now.'"
    },
    {
      q: "4. When will the updated balance appear on her app?",
      opts: [
        "Immediately in 5 minutes.",
        "Within 24 hours (plus a confirmation email right now).",
        "Next billing cycle in 30 days.",
        "Within 5 to 7 business days."
      ],
      ans: 1,
      exp: "It updates automatically within 24 hours, and David sends a confirmation email immediately."
    }
  ];

  const SPOT_DATA = [
    {
      id: "st1",
      audio: "audio/spot_01.mp3",
      shown: "I sincerely apologize for the delay in delivering your invoice this morning.",
      wrongIdx: 9,
      correctWord: "package",
      exp: "Audio says 'package', not 'invoice'."
    },
    {
      id: "st2",
      audio: "audio/spot_02.mp3",
      shown: "We have escalated your billing issue to our specialist team for normal review.",
      wrongIdx: 11,
      correctWord: "priority",
      exp: "Audio says 'priority review', not 'normal review'."
    },
    {
      id: "st3",
      audio: "audio/spot_03.mp3",
      shown: "Please restart your router and wait twenty seconds before reconnecting.",
      wrongIdx: 6,
      correctWord: "thirty",
      exp: "Audio says 'thirty seconds', not 'twenty seconds'."
    },
    {
      id: "st4",
      audio: "audio/spot_04.mp3",
      shown: "Your yearly subscription has been canceled, and no further charges will apply.",
      wrongIdx: 1,
      correctWord: "monthly",
      exp: "Audio says 'monthly subscription', not 'yearly subscription'."
    },
    {
      id: "st5",
      audio: "audio/spot_05.mp3",
      shown: "You will receive a confirmation message with your new tracking number within five hours.",
      wrongIdx: 13,
      correctWord: "two",
      exp: "Audio says 'within two hours', not 'five hours'."
    }
  ];

  const GRAMMAR_DATA = [
    {
      q: "1. Choose the correct sentence:",
      opts: [
        "He don't have access to the billing portal.",
        "He doesn't has access to the billing portal.",
        "He doesn't have access to the billing portal.",
        "He isn't have access to the billing portal."
      ],
      ans: 2,
      exp: "After 'doesn't', always use the base verb ('have', never 'has')."
    },
    {
      q: "2. I'm sorry for the delay that ___ yesterday.",
      opts: ["happen", "happens", "happened", "was happen"],
      ans: 2,
      exp: "'Yesterday' requires simple past tense: 'happened'."
    },
    {
      q: "3. Could you give me more ___ about your order?",
      opts: ["informations", "an information", "information", "many information"],
      ans: 2,
      exp: "'Information' is uncountable in English — never add '-s' or 'an'."
    },
    {
      q: "4. I look forward to ___ from you soon.",
      opts: ["hear", "hearing", "heard", "hears"],
      ans: 1,
      exp: "In 'look forward to', 'to' is a preposition, so it's always followed by verb-ing ('hearing')."
    },
    {
      q: "5. If I ___ you, I would restart the device first.",
      opts: ["am", "was", "were", "will be"],
      ans: 2,
      exp: "Second conditional advice uses 'If I were you'."
    },
    {
      q: "6. She has been waiting on hold ___ twenty minutes.",
      opts: ["since", "for", "during", "from"],
      ans: 1,
      exp: "Use 'for' with a duration (20 minutes) and 'since' with a starting point (2:00 PM)."
    },
    {
      q: "7. Neither the manager nor the agents ___ available right now.",
      opts: ["is", "was", "are", "be"],
      ans: 2,
      exp: "With 'neither... nor...', the verb agrees with the closest subject ('agents' → 'are')."
    },
    {
      q: "8. Please let me know when the technician ___.",
      opts: ["will arrive", "arrives", "arriving", "arrived"],
      ans: 1,
      exp: "After time words like 'when / as soon as / before' for the future, use present simple ('arrives')."
    }
  ];

  const HR_DATA = [
    {
      q: "1. Tell me about yourself.",
      ans: "Sure! My name is [Name], and I graduated in [Major] from [University]. Over the past year, I've focused on building strong English communication and problem-solving skills through [experience/projects]. I genuinely enjoy helping people solve issues calmly and clearly, which is why I'm excited to grow my career in customer service.",
      tip: "HR Tip: Keep it 45–60 seconds. Focus on communication + problem-solving, not your full life story."
    },
    {
      q: "2. How would you handle an angry or shouting customer?",
      ans: "First, I'd stay calm and let them finish without interrupting — they're upset with the situation, not with me personally. Next, I'd acknowledge their frustration with genuine empathy, check their account details, and focus immediately on a clear solution or timeline so they feel heard.",
      tip: "HR Tip: Recruiters listen for 3 words: Calm, Empathy, Solution."
    },
    {
      q: "3. Why do you want to work in a call center?",
      ans: "I see it as a fast-paced environment where I can use my English daily, learn international customer standards, and build a clear career path based on performance — whether into QA, training, or team leadership.",
      tip: "HR Tip: Never say 'just to get any salary right now' — show career growth."
    },
    {
      q: "4. What is your biggest weakness?",
      ans: "In the past, I used to spend extra time double-checking small details to make sure everything was perfect. Recently, I started using quick checklists and time limits so I keep the same accuracy while staying fast.",
      tip: "HR Tip: Always end with the system you use today to fix it."
    },
    {
      q: "5. Are you comfortable with rotational shifts and KPIs?",
      ans: "Yes, completely comfortable with both. I actually appreciate clear KPIs because they show me exactly what I'm doing well and what to improve, and I'm fully flexible with rotational shifts.",
      tip: "HR Tip: Be direct and confident — hesitation here is a common red flag."
    },
    {
      q: "6. Why should we hire you over other candidates?",
      ans: "Because I combine strong, clear English with real patience under pressure. I'm quick to learn new systems, open to coaching, and focused on leaving every customer feeling respected and helped.",
      tip: "HR Tip: Tie your answer directly to what makes a great agent on the floor."
    }
  ];

  const completed = new Set();
  const TOTAL_DRILLS = SHADOW_DATA.length + SPEAKING_TASKS.length + DIALOGUE_QS.length + SPOT_DATA.length + GRAMMAR_DATA.length;
  let shadowRate = 1;
  let activeAudio = null;
  let activeRecorder = null;
  let activeRecBtn = null;

  function markDone(key) {
    completed.add(key);
    document.getElementById("session-progress-text").textContent =
      `${completed.size} / ${TOTAL_DRILLS} drills completed`;
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.style.display = "block";
    clearTimeout(t._id);
    t._id = setTimeout(() => { t.style.display = "none"; }, 2000);
  }

  function playClip(src, rate) {
    if (activeAudio) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    }
    activeAudio = new Audio(src);
    activeAudio.playbackRate = rate || 1;
    activeAudio.play().catch(() => showToast("Tap again to allow audio playback."));
  }

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const IS_ANDROID = /Android/i.test(navigator.userAgent || "");
  const IS_IOS = /iPhone|iPad|iPod/i.test(navigator.userAgent || "") || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const IS_MOBILE = IS_ANDROID || IS_IOS || /Mobile/i.test(navigator.userAgent || "");
  let iosFallbackForced = false;

  function checkHubBrowser() {
    const ua = navigator.userAgent || "";
    const isAndroid = /Android/i.test(ua);
    const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isInApp = /(FBAN|FBAV|Instagram|WhatsApp|Line|Snapchat|BytedanceWebview|Musical_ly|TikTok|Telegram|GSA|\bwv\b)/i.test(ua);
    const isAltAndroid = isAndroid && /(SamsungBrowser|OPR|Opera|Firefox|UCBrowser|MiuiBrowser|DuckDuckGo|YaBrowser|EdgA)/i.test(ua);
    const isRealAndroidChrome = isAndroid && /Chrome\/\d+/i.test(ua) && !isInApp && !isAltAndroid;
    const isAltIOS = isIOS && /(CriOS|FxiOS|EdgiOS|OPiOS)/i.test(ua);
    const isRealIOSSafari = isIOS && /Safari/i.test(ua) && !isInApp && !isAltIOS;
    const isRealDesktopOk = !isAndroid && !isIOS && (Boolean(SpeechRec) || (/Safari/i.test(ua) && !/Chrome|Edg|OPR/i.test(ua)));
    const box = document.getElementById("browser-warning");
    if (!box) return;
    if (isRealAndroidChrome || (isRealIOSSafari && SpeechRec) || isRealDesktopOk) {
      box.style.display = "none";
      return;
    }
    if (isRealIOSSafari && !SpeechRec) {
      box.style.display = "block";
      box.innerHTML = `<b>📱 Classic iPhone Safari Mode Ready:</b> Tap Speak below and press your <b>iPhone Keyboard Mic 🎙️</b> to get instant AI scores!`;
      return;
    }
    if (isAndroid) {
      const stripped = window.location.href.replace(/^https?:\/\//i, "");
      const intentUrl = `intent://${stripped}#Intent;scheme=https;package=com.android.chrome;end`;
      box.style.display = "block";
      box.innerHTML =
        `<b>Google Chrome Recommended for AI Voice Scoring:</b> WhatsApp's in-app browser blocks mic recognition.<br/>` +
        `<a href="${intentUrl}" class="btn btn-play" style="margin-top:8px; width:100%; justify-content:center;">🚀 Open in Google Chrome (1 Tap) →</a>`;
    } else if (isIOS) {
      box.style.display = "block";
      box.innerHTML = `<b>🧭 Safari Required on iPhone:</b> Tap the <b>⋯</b> or <b>Safari compass 🧭</b> icon and select <b>Open in Safari</b> so live AI voice scoring works.`;
    } else {
      box.style.display = "block";
      box.innerHTML = `<b>Chrome or Safari Required:</b> Open this page in <b>Google Chrome</b>, <b>Safari</b>, or <b>Edge</b> for live AI speaking scores.`;
    }
  }
  checkHubBrowser();

  function escHtml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function normWords(raw) {
    return String(raw || "")
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/\bi'm\b/g, "i am").replace(/\bdon't\b/g, "do not").replace(/\bdoesn't\b/g, "does not")
      .replace(/\bcan't\b/g, "cannot").replace(/\bwon't\b/g, "will not").replace(/\bi'll\b/g, "i will")
      .replace(/\bi've\b/g, "i have").replace(/\byou're\b/g, "you are")
      .replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim()
      .split(" ").filter(Boolean);
  }

  function editDist(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
    }
    return dp[m][n];
  }

  function gradeShadowSentence(target, spoken) {
    const tWords = normWords(target);
    const sWords = normWords(spoken);
    if (!sWords.length) return { score: 0, report: tWords.map((w) => ({ w, st: "miss" })), missed: tWords };
    const used = new Array(sWords.length).fill(false);
    let sum = 0;
    const report = [], missed = [];
    tWords.forEach((tw) => {
      let best = 0, bj = -1;
      for (let j = 0; j < sWords.length; j++) {
        if (used[j]) continue;
        let sc = 0;
        if (tw === sWords[j]) sc = 1;
        else if (Math.max(tw.length, sWords[j].length) >= 4 && editDist(tw, sWords[j]) <= 1) sc = 0.88;
        else if (Math.max(tw.length, sWords[j].length) >= 8 && editDist(tw, sWords[j]) <= 2) sc = 0.85;
        if (sc > best) { best = sc; bj = j; }
      }
      if (best >= 0.82 && bj !== -1) {
        used[bj] = true;
        sum += best;
        report.push({ w: tw, st: best >= 0.95 ? "ok" : "close" });
      } else {
        report.push({ w: tw, st: "miss" });
        missed.push(tw);
      }
    });
    const score = Math.min(100, Math.round((sum / Math.max(1, tWords.length)) * 100));
    return { score, report, missed };
  }

  const HUB_TRAPS = [
    { rx: /\bhe don t\b|\bhe do not\b/, msg: "Use 'he doesn't' instead of 'he don't'." },
    { rx: /\bi am (understand|agree|see|know|have)\b/, msg: "Say 'I understand / I agree' directly without 'am'." },
    { rx: /\bin hold\b/, msg: "Say 'ON hold' (not 'in hold')." },
    { rx: /\b(informations|advices|peoples)\b/, msg: "Check uncountable/plural nouns ('information', 'advice', 'people')." },
    { rx: /\b(must|should|can|will) to [a-z]+\b/, msg: "Use a bare verb after modals without 'to'." },
    { rx: /\bmore (better|easier|faster)\b/, msg: "Avoid double comparatives ('better', not 'more better')." }
  ];

  function gradeFreeTalk(spoken, durationSec) {
    const words = normWords(spoken);
    const wc = words.length;
    const lower = " " + words.join(" ") + " ";
    if (wc < 8) {
      return { score: 0, wc, wpm: 0, notes: ["No clear speech captured (or too short). Speak clearly for 25–45 seconds in Chrome/Safari."] };
    }
    const mins = Math.max(0.2, (durationSec || 25) / 60);
    const wpm = Math.round(wc / mins);
    const lenSc = Math.min(1, wc / 65);
    const paceSc = (wpm >= 95 && wpm <= 170) ? 1 : (wpm >= 75 ? 0.82 : 0.65);
    const conns = lower.match(/\b(first|second|however|although|because|for example|for instance|overall|finally|personally|understand|apologize|sorry)\b/g) || [];
    const uniqueConn = new Set(conns).size;
    const connSc = Math.min(1, uniqueConn / 3);
    const notes = [];
    let gramSc = 0.95;
    HUB_TRAPS.forEach((t) => { if (t.rx.test(lower)) { notes.push("⚠️ Grammar: " + t.msg); gramSc -= 0.16; } });
    if (wc < 45) notes.push(`🗣️ Speak a bit longer (${wc} words — aim for 60+ words in 45s to hit B2).`);
    if (wpm < 90) notes.push(`⏱️ Pace was ${wpm} WPM — try keeping a smoother flow (target 105–145 WPM).`);
    if (uniqueConn < 2) notes.push("🔗 Add B2 connectors like 'First of all', 'For example', 'However', or 'Overall'.");
    if (!notes.length) notes.push("✅ Strong B2 fluency, clear pacing, and zero grammar traps detected!");
    const score = Math.max(0, Math.min(100, Math.round((lenSc * 0.35 + paceSc * 0.25 + connSc * 0.20 + Math.max(0.4, gramSc) * 0.20) * 100)));
    return { score, wc, wpm, notes };
  }

  let activeVoice = null;
  function stopActiveVoice() {
    if (activeVoice) {
      const fn = activeVoice.stop;
      activeVoice = null;
      fn();
    }
  }

  function startLiveVoice(btn, liveBox, onDone) {
    if (activeVoice && activeVoice.btn === btn) {
      stopActiveVoice();
      return;
    }
    stopActiveVoice();

    function mountHubFallback() {
      const old = liveBox.parentElement.querySelector(".hub-fb-box");
      if (old) old.remove();
      btn.classList.add("recording");
      btn.dataset.origLabel = btn.dataset.origLabel || btn.textContent;
      btn.textContent = "⏹ Submit & Get AI Score";
      liveBox.style.display = "block";
      liveBox.innerHTML = `<div style="font-size:0.78rem; color:#67e8f9; margin-bottom:5px;">📱 iPhone Safari Voice Mode — Tap below &amp; press your Keyboard Mic 🎙️ to speak (works on all iPhones &amp; Private Mode):</div><textarea class="hub-fb-box" rows="2" placeholder="Tap here → press Keyboard Mic 🎙️ and speak..." style="width:100%; background:#07090f; color:#fff; border:1px solid rgba(255,255,255,0.2); border-radius:8px; padding:8px; font-size:0.88rem; font-family:inherit;"></textarea>`;
      const ta = liveBox.querySelector(".hub-fb-box");
      const startTs = Date.now();
      setTimeout(() => { try { ta.focus(); } catch (_) {} }, 60);
      const stop = () => {
        const transcript = (ta && ta.value || "").trim();
        const dur = Math.max(1, (Date.now() - startTs) / 1000);
        btn.classList.remove("recording");
        btn.textContent = btn.dataset.origLabel || "🎙️ Try Again (AI Score)";
        onDone(transcript, dur);
      };
      activeVoice = { btn, stop };
    }

    if (!SpeechRec || (IS_IOS && iosFallbackForced)) {
      mountHubFallback();
      return;
    }

    let active = true, startTs = Date.now(), committed = [], finals = {}, interim = "", rec = null, restartT = null, silentT = null, iosEmptyEnds = 0, heardAny = false;
    function getTxt() {
      const keys = Object.keys(finals).map(Number).sort((a, b) => a - b);
      const parts = committed.concat(keys.map((k) => finals[k]));
      if (interim.trim()) parts.push(interim.trim());
      return parts.join(" ").replace(/\s+/g, " ").trim();
    }
    function switchToHubFallback() {
      active = false;
      iosFallbackForced = true;
      clearTimeout(restartT);
      clearTimeout(silentT);
      if (rec) { try { rec.stop(); } catch (_) {} rec = null; }
      mountHubFallback();
      showToast("iPhone Keyboard Mic mode active — tap the box & press 🎙️!");
    }
    function renderLiveStatus() {
      const heard = getTxt();
      if (IS_IOS && !heard) {
        liveBox.innerHTML = `<div>🎙️ Listening... speak clearly now.</div><div style="margin-top:6px;"><button type="button" class="btn-hub-ios-fb" style="background:rgba(34,211,238,0.12); color:#67e8f9; border:1px solid rgba(34,211,238,0.4); border-radius:999px; padding:5px 12px; font-size:0.75rem; font-weight:700; cursor:pointer;">📱 Mic silent? Tap for iPhone Keyboard Mic 🎙️</button></div>`;
        const b = liveBox.querySelector(".btn-hub-ios-fb");
        if (b) b.addEventListener("click", switchToHubFallback);
      } else {
        liveBox.textContent = "🎙️ Heard: " + (heard || "Listening...");
      }
    }
    function spawn() {
      const r = new SpeechRec();
      r.lang = "en-US";
      r.continuous = !IS_ANDROID;
      r.interimResults = true;
      r.maxAlternatives = 1;
      r.onresult = (ev) => {
        heardAny = true;
        let ci = "";
        for (let i = 0; i < ev.results.length; i++) {
          const res = ev.results[i];
          if (res.isFinal) { if (!finals[i]) finals[i] = res[0] ? res[0].transcript : ""; }
          else ci += (res[0] ? res[0].transcript : "") + " ";
        }
        interim = ci.trim();
        renderLiveStatus();
      };
      r.onerror = (ev) => {
        const code = ev && ev.error ? ev.error : "";
        if (IS_IOS && (code === "not-allowed" || code === "service-not-allowed" || code === "audio-capture")) {
          switchToHubFallback();
          return;
        }
        if (IS_IOS && code === "no-speech" && !heardAny) {
          iosEmptyEnds++;
          if (iosEmptyEnds >= 2 && active) { switchToHubFallback(); return; }
        }
        if (code === "not-allowed" || code === "service-not-allowed") {
          active = false;
          showToast("Allow microphone access in Chrome/Safari settings.");
        }
      };
      r.onend = () => {
        Object.keys(finals).map(Number).sort((a, b) => a - b).forEach((k) => committed.push(finals[k]));
        finals = {};
        if (interim.trim()) { committed.push(interim.trim()); interim = ""; }
        if (IS_IOS && active && !heardAny) {
          iosEmptyEnds++;
          if (iosEmptyEnds >= 2) { switchToHubFallback(); return; }
        }
        if (active) {
          clearTimeout(restartT);
          restartT = setTimeout(() => {
            if (!active) return;
            rec = spawn();
            try { rec.start(); } catch (_) { if (IS_IOS) switchToHubFallback(); }
          }, IS_MOBILE ? 140 : 60);
        }
      };
      return r;
    }

    btn.classList.add("recording");
    btn.dataset.origLabel = btn.dataset.origLabel || btn.textContent;
    btn.textContent = "⏹ Stop & Get Score";
    liveBox.style.display = "block";
    renderLiveStatus();
    rec = spawn();
    try { rec.start(); } catch (_) { if (IS_IOS) { switchToHubFallback(); return; } }
    if (IS_IOS) {
      silentT = setTimeout(() => {
        if (active && !heardAny) {
          const b = liveBox.querySelector(".btn-hub-ios-fb");
          if (b) {
            b.style.background = "rgba(245,196,81,0.22)";
            b.style.color = "#fde68a";
            b.style.borderColor = "rgba(245,196,81,0.7)";
          }
        }
      }, 3500);
    }

    const stop = () => {
      active = false;
      clearTimeout(restartT);
      clearTimeout(silentT);
      if (rec) { try { rec.stop(); } catch (_) {} }
      btn.classList.remove("recording");
      btn.textContent = btn.dataset.origLabel || "🎙️ Try Again (AI Score)";
      setTimeout(() => {
        const transcript = getTxt();
        if (IS_IOS && !transcript.trim()) iosFallbackForced = true;
        const dur = Math.max(1, (Date.now() - startTs) / 1000);
        onDone(transcript, dur);
      }, IS_MOBILE ? 450 : 550);
    };
    activeVoice = { btn, stop };
  }

  const DAY_SCHEDULE = {
    1: {
      tab: "shadow",
      unlockAt: Date.parse("2026-12-22T00:00:00+02:00"),
      title: "Shadowing & Private Speaking Studio",
      desc: "6 real call center sentences (Normal & 0.85x Slow) + 100% private self-recorder + 2 speaking tasks."
    },
    2: {
      tab: "dialogue",
      unlockAt: Date.parse("2026-12-23T00:00:00+02:00"),
      title: "Call Center Listening Dialogue",
      desc: "A realistic 2-voice billing support conversation with 0.85x/1.0x speed, hidden transcript, and 4 comprehension questions."
    },
    3: {
      tab: "spot",
      unlockAt: Date.parse("2026-12-24T00:00:00+02:00"),
      title: "Listen & Spot the Wrong Word",
      desc: "5 real audio clips where 1 written word doesn't match what you hear — tap the wrong word to sharpen your exam ear!"
    },
    4: {
      tab: "grammar",
      unlockAt: Date.parse("2026-12-25T00:00:00+02:00"),
      title: "8 Call Center Grammar Traps (B1 → B2)",
      desc: "The exact grammar mistakes that drop candidates from B2 to B1+ with instant explanations."
    },
    5: {
      tab: "hr",
      unlockAt: Date.parse("2026-12-26T00:00:00+02:00"),
      title: "Top 6 Call Center HR Interview Q&As",
      desc: "Natural B2 model answers and recruiter tips for the most common Egypt Call Center HR questions."
    }
  };

  const PREVIEW_ALL = window.location.search.indexOf("preview=all") !== -1;

  function isDayUnlocked(dayNum) {
    if (PREVIEW_ALL) return true;
    const cfg = DAY_SCHEDULE[dayNum];
    return !cfg || Date.now() >= cfg.unlockAt;
  }

  function getLatestOpenDay() {
    let latest = 1;
    for (let d = 1; d <= 5; d++) {
      if (isDayUnlocked(d)) latest = d;
    }
    return latest;
  }

  function formatCountdown(ms) {
    if (ms <= 0) return "UNLOCKING NOW...";
    const totalSec = Math.floor(ms / 1000);
    const days = Math.floor(totalSec / 86400);
    const hrs = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return days > 0
      ? `${days}d ${pad(hrs)}h ${pad(mins)}m ${pad(secs)}s`
      : `${pad(hrs)}h ${pad(mins)}m ${pad(secs)}s`;
  }

  let lockedTimerId = null;

  function syncDayLocks() {
    let openCount = 0;
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const dayNum = Number(btn.dataset.day);
      const unlocked = isDayUnlocked(dayNum);
      if (unlocked) openCount++;
      btn.classList.toggle("is-locked", !unlocked);
      const ic = btn.querySelector(".lock-ic");
      if (ic) ic.textContent = unlocked ? "✅" : "🔒";
    });
    const remaining = 5 - openCount;
    const progEl = document.getElementById("session-progress-text");
    if (progEl && completed.size === 0) {
      progEl.textContent = remaining > 0
        ? `Day ${openCount} of 5 Live • ${remaining} Upcoming`
        : "All 5 Days Unlocked!";
    }
  }

  function openDayTab(btn) {
    const dayNum = Number(btn.dataset.day);
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    clearInterval(lockedTimerId);

    if (isDayUnlocked(dayNum)) {
      document.getElementById("panel-" + btn.dataset.tab).classList.add("active");
    } else {
      const cfg = DAY_SCHEDULE[dayNum];
      document.getElementById("locked-day-badge").textContent = `DAY ${dayNum} • LOCKED`;
      document.getElementById("locked-day-title").textContent = cfg.title;
      document.getElementById("locked-day-desc").textContent = cfg.desc;
      const cdEl = document.getElementById("locked-countdown");
      const tick = () => {
        const diff = cfg.unlockAt - Date.now();
        cdEl.textContent = formatCountdown(diff);
        if (diff <= 0) {
          clearInterval(lockedTimerId);
          syncDayLocks();
          openDayTab(btn);
        }
      };
      tick();
      lockedTimerId = setInterval(tick, 1000);
      document.getElementById("panel-locked").classList.add("active");
    }
  }

  // Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => openDayTab(btn));
  });
  document.getElementById("btn-back-to-open").addEventListener("click", () => {
    const latest = getLatestOpenDay();
    const targetBtn = document.querySelector(`.tab-btn[data-day="${latest}"]`);
    if (targetBtn) openDayTab(targetBtn);
  });
  syncDayLocks();

  // Speed toggles
  document.querySelectorAll("#shadow-speed-toggle .spd-btn").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("#shadow-speed-toggle .spd-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      shadowRate = parseFloat(b.dataset.rate);
    });
  });
  document.querySelectorAll("#diag-speed-toggle .spd-btn").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("#diag-speed-toggle .spd-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      document.getElementById("dialogue-audio").playbackRate = parseFloat(b.dataset.rate);
    });
  });
  document.getElementById("toggle-transcript-btn").addEventListener("click", () => {
    const box = document.getElementById("dialogue-transcript");
    box.style.display = box.style.display === "none" ? "flex" : "none";
  });

  // Render Shadowing (With Live Word-by-Word AI Score)
  const shadowList = document.getElementById("shadow-list");
  SHADOW_DATA.forEach((item, i) => {
    const el = document.createElement("div");
    el.className = "drill-item";
    el.innerHTML = `
      <div class="drill-top">
        <span class="drill-num">SENTENCE ${i + 1} / ${SHADOW_DATA.length}</span>
        <span class="drill-tip">${item.tip}</span>
      </div>
      <div class="drill-sentence">"${item.text}"</div>
      <div class="controls-row">
        <button type="button" class="btn btn-play">🔊 Listen</button>
        <button type="button" class="btn btn-rec">🎙️ Speak &amp; Get AI Score</button>
      </div>
      <div class="live-voice-box"></div>
      <div class="score-card"></div>
    `;
    el.querySelector(".btn-play").addEventListener("click", () => playClip(item.audio, shadowRate));
    const recBtn = el.querySelector(".btn-rec");
    const liveBox = el.querySelector(".live-voice-box");
    const scCard = el.querySelector(".score-card");
    recBtn.addEventListener("click", () => {
      startLiveVoice(recBtn, liveBox, (transcript) => {
        const res = gradeShadowSentence(item.text, transcript);
        const cls = res.score >= 82 ? "pass" : res.score >= 60 ? "mid" : "low";
        const label = res.score >= 82 ? "B2 Clear!" : res.score >= 60 ? "Almost — Check Red Words" : "Try Slower & Clearer";
        const diffHtml = res.report.map((r) => `<span class="wd-${r.st}">${escHtml(r.w)}</span>`).join("");
        const note = res.missed.length
          ? `<b>Words to fix:</b> ${escHtml(res.missed.join(", "))} — listen at 0.85x and try again!`
          : `<b>Awesome pronunciation!</b> Every word matched cleanly.`;
        scCard.style.display = "block";
        scCard.innerHTML = `
          <div class="score-head">
            <span class="score-pill ${cls}">Score: ${res.score}% • ${label}</span>
            <span class="muted">100% Private</span>
          </div>
          <div class="word-diff">${diffHtml}</div>
          <div class="fb-notes">${note}</div>
        `;
        markDone("sh_" + i);
      });
    });
    shadowList.appendChild(el);
  });

  // Render Speaking Tasks (With Live B2 WPM & Grammar Feedback)
  const speakList = document.getElementById("speaking-tasks");
  SPEAKING_TASKS.forEach((t, ti) => {
    const el = document.createElement("div");
    el.className = "drill-item";
    el.innerHTML = `
      <div class="drill-top">
        <span class="drill-num">${t.title}</span>
        <span class="timer-badge">⏱ 00:45</span>
      </div>
      <div class="drill-sentence">${t.prompt}</div>
      <div class="muted" style="margin-bottom:10px;">${t.hints.join("<br/>")}</div>
      <div class="controls-row">
        <button type="button" class="btn btn-rec">🎙️ Start 45s Speaking &amp; AI Feedback</button>
      </div>
      <div class="live-voice-box"></div>
      <div class="score-card"></div>
    `;
    let sec = 45, iv = null;
    const badge = el.querySelector(".timer-badge");
    const recBtn = el.querySelector(".btn-rec");
    const liveBox = el.querySelector(".live-voice-box");
    const scCard = el.querySelector(".score-card");
    recBtn.addEventListener("click", () => {
      if (activeVoice && activeVoice.btn === recBtn) {
        clearInterval(iv);
        stopActiveVoice();
        return;
      }
      clearInterval(iv);
      sec = 45;
      badge.textContent = "⏱ 00:45";
      iv = setInterval(() => {
        sec--;
        badge.textContent = `⏱ 00:${String(Math.max(0, sec)).padStart(2, "0")}`;
        if (sec <= 0) {
          clearInterval(iv);
          if (activeVoice && activeVoice.btn === recBtn) stopActiveVoice();
        }
      }, 1000);
      startLiveVoice(recBtn, liveBox, (transcript, dur) => {
        clearInterval(iv);
        const res = gradeFreeTalk(transcript, dur);
        const cls = res.score >= 78 ? "pass" : res.score >= 58 ? "mid" : "low";
        scCard.style.display = "block";
        scCard.innerHTML = `
          <div class="score-head">
            <span class="score-pill ${cls}">Speaking Score: ${res.score}%</span>
            <span class="muted">${res.wc} words • ${res.wpm} WPM</span>
          </div>
          <div class="fb-notes">${res.notes.map((n) => `<div>${escHtml(n)}</div>`).join("")}</div>
        `;
        markDone("ft_" + ti);
      });
    });
    speakList.appendChild(el);
  });

  // Render Dialogue Quiz
  const diagQuiz = document.getElementById("dialogue-quiz");
  DIALOGUE_QS.forEach((item, qi) => {
    const el = document.createElement("div");
    el.className = "drill-item";
    el.innerHTML = `
      <div class="q-title">${item.q}</div>
      <div class="opt-grid">
        ${item.opts.map((o, oi) => `<button type="button" class="opt-btn" data-oi="${oi}">${o}</button>`).join("")}
      </div>
      <div class="explain">${item.exp}</div>
    `;
    const btns = el.querySelectorAll(".opt-btn");
    const exp = el.querySelector(".explain");
    btns.forEach((b) => {
      b.addEventListener("click", () => {
        const oi = Number(b.dataset.oi);
        btns.forEach((x, idx) => {
          x.disabled = true;
          if (idx === item.ans) x.classList.add("correct");
          else if (idx === oi) x.classList.add("wrong");
        });
        exp.style.display = "block";
        markDone("dq_" + qi);
      });
    });
    diagQuiz.appendChild(el);
  });

  // Render Spot the Wrong Word
  let spotFixed = 0;
  const spotList = document.getElementById("spot-list");
  SPOT_DATA.forEach((item, si) => {
    const words = item.shown.split(" ");
    const el = document.createElement("div");
    el.className = "drill-item";
    el.innerHTML = `
      <div class="drill-top">
        <span class="drill-num">CLIP ${si + 1} / ${SPOT_DATA.length}</span>
        <button type="button" class="btn btn-play btn-sm">🔊 Play Audio</button>
      </div>
      <div class="word-tokens">
        ${words.map((w, wi) => `<button type="button" class="w-chip" data-wi="${wi}">${w}</button>`).join("")}
      </div>
      <div class="explain"></div>
    `;
    el.querySelector(".btn-play").addEventListener("click", () => playClip(item.audio, 1));
    const chips = el.querySelectorAll(".w-chip");
    const exp = el.querySelector(".explain");
    let solved = false;
    chips.forEach((ch) => {
      ch.addEventListener("click", () => {
        if (solved) return;
        const wi = Number(ch.dataset.wi);
        if (wi === item.wrongIdx) {
          solved = true;
          ch.classList.add("hit");
          ch.textContent = `${words[wi]} → ${item.correctWord}`;
          exp.innerHTML = `✅ <b>Spot on!</b> ${item.exp}`;
          exp.style.display = "block";
          spotFixed++;
          document.getElementById("spot-score-pill").textContent = `${spotFixed} / ${SPOT_DATA.length} Fixed`;
          markDone("sp_" + si);
        } else {
          ch.classList.add("miss");
          setTimeout(() => ch.classList.remove("miss"), 650);
          showToast("Not that word — listen again!");
        }
      });
    });
    spotList.appendChild(el);
  });

  // Render Grammar Traps
  let gramScore = 0;
  const gramList = document.getElementById("grammar-list");
  GRAMMAR_DATA.forEach((item, gi) => {
    const el = document.createElement("div");
    el.className = "drill-item";
    el.innerHTML = `
      <div class="q-title">${item.q}</div>
      <div class="opt-grid">
        ${item.opts.map((o, oi) => `<button type="button" class="opt-btn" data-oi="${oi}">${o}</button>`).join("")}
      </div>
      <div class="explain">${item.exp}</div>
    `;
    const btns = el.querySelectorAll(".opt-btn");
    const exp = el.querySelector(".explain");
    btns.forEach((b) => {
      b.addEventListener("click", () => {
        const oi = Number(b.dataset.oi);
        if (oi === item.ans) {
          gramScore++;
          document.getElementById("grammar-score-pill").textContent = `${gramScore} / ${GRAMMAR_DATA.length} Correct`;
        }
        btns.forEach((x, idx) => {
          x.disabled = true;
          if (idx === item.ans) x.classList.add("correct");
          else if (idx === oi) x.classList.add("wrong");
        });
        exp.style.display = "block";
        markDone("gr_" + gi);
      });
    });
    gramList.appendChild(el);
  });

  // Render HR Q&As
  const hrList = document.getElementById("hr-list");
  HR_DATA.forEach((item, idx) => {
    const el = document.createElement("div");
    el.className = "hr-item" + (idx === 0 ? " open" : "");
    el.innerHTML = `
      <button type="button" class="hr-trigger">
        <span>${item.q}</span>
        <span>▾</span>
      </button>
      <div class="hr-body">
        <div class="hr-ans">"${item.ans}"</div>
        <div class="hr-tip">${item.tip}</div>
      </div>
    `;
    el.querySelector(".hr-trigger").addEventListener("click", () => {
      el.classList.toggle("open");
    });
    hrList.appendChild(el);
  });
})();
