document.addEventListener("DOMContentLoaded", () => {
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const heroCopyEl = document.querySelector(".hero-copy");
  const originalHeroCopyText = heroCopyEl ? heroCopyEl.textContent.replace(/\u200B/g, "").trim() : "";
  const headerEl = document.querySelector("header");

  // --------------------------------------------------
  // 2スマホじヒーローセクション表示時だけヘッダーを下部に移動するクラス切り替え
  // --------------------------------------------------
  const updateHeaderState = () => {
    if (!headerEl) return;
    const activeSection = document.querySelector(".fade-section.is-active");
    const isHero = !activeSection || activeSection.classList.contains("hero") || activeSection.id === "top";
    headerEl.classList.toggle("is-hero-bottom", isHero);
  };

  const typingTarget = document.getElementById("typing");
  const typingWords = [
    { sequence: ["yu", "ゆう", "ゆうj", "ゆうju", "ゆうじゅう", "優柔", "優柔不断"] },
    { sequence: ["s", "さ", "さt", "さと", "さとう", "佐藤", "佐藤d", "佐藤だ", "佐藤だい", "佐藤大s", "佐藤大す", "佐藤大すk", "佐藤大すけ", "佐藤大助", "佐藤大介", "佐藤大祐"] },
    { sequence: ["w", "わ", "わt", "わた", "わたs", "わたし", "私"] },
    { sequence: ["n", "な", "なt", "なつ", "夏", "夏b", "夏ば", "夏ばt", "夏ばて", "夏バテ"] },
    { sequence: ["え", "えい", "えいg", "えいが", "映画", "映画s", "映画す", "映画すき", "映画好き"] },
    { sequence: ["n", "に", "にn", "にん", "にんg", "にんげ", "にんげn", "にんげん", "人間"] }
  ];

  if (typingTarget) {
    let wordIndex = 0;
    const typingLoop = async () => {
      while (true) {
        for (const frame of typingWords[wordIndex].sequence) {
          typingTarget.textContent = frame;
          await sleep(130);
        }
        await sleep(2000);
        while (typingTarget.textContent.length > 0) {
          typingTarget.textContent = typingTarget.textContent.slice(0, -1);
          await sleep(80);
        }
        wordIndex = (wordIndex + 1) % typingWords.length;
      }
    };
    typingLoop();
  }

  //
  //  WORKSセクションの横スクロールバーとつまみ
  //
  const slider = document.querySelector(".works-slider");
  const scrollbar = document.querySelector(".scrollbar");
  const thumb = document.querySelector(".scrollbar-thumb");

  if (slider && scrollbar && thumb) {
    let isDragging = false;
    let startX = 0;
    let startLeft = 0;

    const updateThumbPosition = () => {
      // スマホサイズ（768px以下）の場合はスクロールバー計算を一切スキップ
      if (window.innerWidth <= 768) return;

      if (!slider || !scrollbar || !thumb) return;
      const maxScroll = slider.scrollWidth - slider.clientWidth;
      const maxLeft = scrollbar.clientWidth - thumb.clientWidth;

      if (maxScroll <= 0 || maxLeft <= 0) {
        thumb.style.left = "0px";
        return;
      }
      thumb.style.left = `${(slider.scrollLeft / maxScroll) * maxLeft}px`;
    };

    slider.addEventListener("scroll", updateThumbPosition);

    const syncSlider = (newLeft, maxLeft) => {
      const clampedLeft = Math.max(0, Math.min(newLeft, maxLeft));
      thumb.style.left = `${clampedLeft}px`;
      const maxScroll = slider.scrollWidth - slider.clientWidth;
      slider.scrollLeft = (maxLeft > 0 ? clampedLeft / maxLeft : 0) * maxScroll;
    };

    thumb.addEventListener("mousedown", (e) => {
      isDragging = true;
      thumb.style.cursor = "grabbing";
      document.body.style.userSelect = "none";
      startX = e.clientX;
      startLeft = thumb.offsetLeft;
    });

    document.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      syncSlider(startLeft + (e.clientX - startX), scrollbar.clientWidth - thumb.clientWidth);
    });

    document.addEventListener("mouseup", () => {
      if (!isDragging) return;
      isDragging = false;
      thumb.style.cursor = "grab";
      document.body.style.userSelect = "";
    });

    scrollbar.addEventListener("mousedown", (e) => {
      if (e.target === thumb) return;
      const clickX = e.clientX - scrollbar.getBoundingClientRect().left;
      syncSlider(clickX - thumb.clientWidth / 2, scrollbar.clientWidth - thumb.clientWidth);
    });
  }

  // --------------------------------------------------
  // 5. 制作実績動画のホバー再生 & FAQアコーディオン開閉
  // --------------------------------------------------
  document.querySelectorAll(".work-video").forEach((video) => {
    video.addEventListener("mouseenter", () => video.play());
    video.addEventListener("mouseleave", () => {
      video.pause();
      video.currentTime = 0;
    });
  });

  document.querySelectorAll(".accordion-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const content = btn.nextElementSibling;
      const plus = btn.querySelector(".plus");
      if (!content) return;
      content.classList.toggle("open");
      if (plus) plus.textContent = content.classList.contains("open") ? "−" : "+";
    });
  });

  // --------------------------------------------------
  // 6. ホバー時の手書きSVG囲みアニメーション
  // --------------------------------------------------
  const heroSection = document.querySelector(".hero");
  if (heroSection) {
    const targetLinks = heroSection.querySelectorAll("a, .what-am-i");
    const svgStage = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svgStage.setAttribute("class", "hand-drawn-fixed-svg");

    svgStage.innerHTML = `
      <defs>
        <filter id="pencil-texture" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" result="displaced" />
          <feGaussianBlur in="displaced" stdDeviation="0.3" />
        </filter>
      </defs>
    `;
    document.body.appendChild(svgStage);

    const createPath = (width, opacity) => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("class", "hand-drawn-path");
      path.style.strokeWidth = width;
      if (opacity) path.style.opacity = opacity;
      svgStage.appendChild(path);
      return path;
    };

    const line1 = createPath("2.8");
    const line2 = createPath("1.4", "0.6");

    const createRoughCircle = (cx, cy, rx, ry, roughness) => {
      const points = [];
      const segments = 24;
      const startAngle = Math.PI / 2;
      for (let i = 0; i <= segments + 5; i++) {
        const angle = startAngle + (i / segments) * Math.PI * 2;
        points.push(`${cx + Math.cos(angle) * (rx + (Math.random() - 0.5) * roughness)},${cy + Math.sin(angle) * (ry + (Math.random() - 0.5) * roughness)}`);
      }
      return `M ${points.join(" L ")}`;
    };

    const runDrawAnimation = (pathElement, duration) => {
      const len = pathElement.getTotalLength();
      pathElement.style.transition = "none";
      pathElement.style.strokeDasharray = `${len} ${len}`;
      pathElement.style.strokeDashoffset = len;
      pathElement.getBoundingClientRect();
      pathElement.style.transition = `stroke-dashoffset ${duration}ms cubic-bezier(0.22, 1, 0.36, 1)`;
      pathElement.style.strokeDashoffset = "0";
    };

    targetLinks.forEach((link) => {
      const isGlitch = link.classList.contains("what-am-i") || link.classList.contains("about-jp");

      link.addEventListener("mouseenter", () => {
        if (isGlitch) {
          document.body.classList.add("glitch-bg-active");
          heroSection.querySelectorAll("h1, .hero-copy, .what-am-i, .about-jp").forEach((el) => el.classList.add("glitch-text-active"));
        } else {
          const rect = link.getBoundingClientRect();
          const x = rect.left + rect.width / 2;
          const y = rect.top + rect.height / 2;
          const rX = rect.width / 2 + 6;
          const rY = rect.height / 2 + 4;

          line1.setAttribute("d", createRoughCircle(x, y, rX, rY, 4));
          line2.setAttribute("d", createRoughCircle(x, y, rX * 0.98, rY * 1.02, 6));

          runDrawAnimation(line1, 750);
          setTimeout(() => runDrawAnimation(line2, 780), 40);
        }
      });

      link.addEventListener("mouseleave", () => {
        if (isGlitch) {
          document.body.classList.remove("glitch-bg-active");
          heroSection.querySelectorAll(".glitch-text-active").forEach((el) => el.classList.remove("glitch-text-active"));
        } else {
          line1.setAttribute("d", "");
          line2.setAttribute("d", "");
        }
      });
    });
  }

  // --------------------------------------------------
  // 7. ABOUT（自己紹介 & 日記）動的タイピング
  // --------------------------------------------------
  const aboutSubBtn = document.querySelector(".about-sub");
  const aboutTextBox = document.querySelector(".about-text");
  const aboutImage = document.querySelector(".about-container .about-image");

  if (aboutTextBox) {
    aboutTextBox.innerHTML = "";
  }

  const variationsData = [
    {
      label: "自己紹介",
      title: [["こんにちは", "こんにちは😄👊"]],
      lines: [
        [["さとうだいすけ", "佐藤大祐"], ["です。", "です。"]],
        [["げんざいは", "現在は"], ["なごやげいじゅつだいがくの", "名古屋芸術大学の"], ["さんねんせい", "三年生"], ["です。", "です。"]],
        [["さいきんは、", "最近は、"], ["なつばてで", "夏バテで"], ["しょくよくが", "食欲が"], ["ないので", "ないので"], ["おひるごはんを", "お昼ご飯を"], ["よういする", "用意する"], ["ひつようが", "必要が"], ["なくなりました。", "なくなりました。"], ["せつやく", "節約"], ["ですね。", "ですね。"]],
        [["あともう", "あともう"], ["ひとつ", "一つ"], ["ふるい", "古い"], ["かめらを", "カメラを"], ["いじっていたら", "いじっていたら"], ["ちびのころの", "チビの頃の"], ["じぶんが", "自分が"], ["でてきたのですが、", "出てきたのですが、"], ["え...", "え..."], ["かわいいが", "可愛いが"], ["すぎる。", "すぎる。"], ["とおもいました。", "と思いました。"]]
      ]
    },
    {
      label: "2026.07.20",
      title: [["８じ。", "8時。"], ["せみの", "蝉の"], ["こえで", "声で"], ["おきた。", "おきた。"]],
      lines: [
        [["あらーむの", "アラームの"], ["かけなくて", "かけなくて"], ["いいから", "いいから"], ["おとくかな。", "お得かな。"], ["なんか", "なんか"], ["なつみたいな", "夏みたいな"], ["ひだった。", "日だった。"], ["こどもの", "子供の"], ["でんしゃに", "電車に"], ["まんぽうだし。", "満帆だし。"], ["あいすも", "アイスも"], ["たべたくなる", "食べたくなる"], ["ひ。", "日。"]],
        [["たとえば", "例えば"], ["きおんが", "気温が"], ["３６どだった", "36℃だった"], ["ときに", "時に"], ["「それもう", "「それもう"], ["たいおんじゃん」", "体温じゃん」"], ["っていうの", "っていうの"], ["いがいで", "以外で"], ["いい", "いい"], ["たとえ", "例え"], ["だしたい。", "出したい。"]],
        [["なつなのに", "夏なのに"], ["ねむい。", "眠い。"], ["なつなのに。", "夏なのに。"]]
      ]
    },
    {
      label: "2026.07.21",
      title: [["たいちょうだけが", "体調だけが"], ["じんせいを", "人生を"], ["すすめていく。", "進めていく。"]],
      lines: [
        [["そんな", "そんな"], ["あつくない", "暑くない"], ["みたいな", "みたいな"], ["くうき", "空気"], ["だして", "出して"], ["くーらー", "クーラー"], ["よわめられても", "弱められても"], ["こまる。", "困る。"]],
        [["よまない", "読まない"], ["ほんが", "本が"], ["つみあがっていくにつれて", "積み上がっていくにつれて"], ["あたまも", "頭も"], ["よくなった", "良くなった"], ["きがしてる。", "気がしてる。"]],
        [["おもったことと", "思ったことと"], ["もじにしたことは", "文字にしたことは"], ["なにかが", "何かが"], ["ちがうような", "違うような"], ["きがする。", "気がする。"]],
        [["あさ。", "朝。"], ["ひからびて", "干からびて"], ["いませんように。", "いませんように。"]]
      ]
    },
    {
      label: "2026.07.22",
      title: [["きしょう。", "起床。"], ["１２じはん。", "12時半。"], ["どっきりみたいな", "ドッキリみたいな"], ["じかんに", "時間に"], ["おきた。", "起きた。"]],
      lines: [
        [["どっきりみたいな", "ドッキリみたいな"], ["あつさ。", "暑さ。"], ["どっきりだったら", "ドッキリだったら"], ["いいのに。", "いいのに。"], ["たぶん", "多分"], ["そのうち", "そのうち"], ["かんばんもって", "看板持って"], ["てったれーって", "テッテレーって"], ["ひとでてくる。", "人出てくる。"], ["いやまじで。", "いやまじで。"]],
        [["なつになると", "夏になると"], ["みずが", "水が"], ["うまいということに", "うまいということに"], ["きづける。", "気づける。"], ["そこだけは", "そこだけは"], ["なつにかんしゃ。", "夏に感謝。"]],
        [["かんしゃ。", "感謝。"], ["かんしゃ。", "感謝。"], ["かんしゃいがいは", "感謝以外は"], ["なにもない。", "何もない。"], ["おもいやりとかもない。", "思いやりとかもない。"]]
      ]
    }
  ];

  let currentAboutIdx = 0;
  let isAboutTyping = false;

  const buildSteps = (segments) => {
    const steps = [];
    let currentFixed = "";

    segments.forEach(([kana, kanji]) => {
      for (let i = 1; i <= kana.length; i++) {
        steps.push([currentFixed, kana.slice(0, i), false]);
      }
      if (kana !== kanji) {
        steps.push([currentFixed, kana, true]);
      }
      currentFixed += kanji;
      steps.push([currentFixed, "", false]);
    });

    return steps;
  };

  // 打たれている文を青い棒を出さずに画面縦中央へ滑らかに追従させる関数
  // --------------------------------------------------
    // ABOUTタイピング時の安全な追従スクロール（他セクションへの干渉を完全カット）
    // --------------------------------------------------
    const scrollToCenter = (targetEl) => {
      const aboutSection = document.getElementById("about");

      // ABOUTセクションが存在しない、または現在アクティブでない場合はスクロール処理を絶対に行わない
      if (!aboutSection || !aboutSection.classList.contains("is-active") || !targetEl) {
        return;
      }

      const sectionRect = aboutSection.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();

      // targetElが画面外にはみ出しそうな時だけ、aboutSection自体のscrollTopのみを操作
      if (targetRect.bottom > sectionRect.bottom - 40 || targetRect.top < sectionRect.top + 40) {
        aboutSection.scrollTop += (targetRect.top - sectionRect.top) - (sectionRect.height / 2);
      }
    };

  const typeLine = async (spanElement, steps) => {
    spanElement.style.visibility = "visible";
    spanElement.innerHTML = "";

    const cursor = document.createElement("span");
    cursor.classList.add("type-cursor");
    let lastFixedText = "";

    for (let i = 0; i < steps.length; i++) {
      const [fixedText, activeText, isSelectMode] = steps[i];
      spanElement.innerHTML = "";

      if (fixedText) {
        const newFixedPart = fixedText.slice(lastFixedText.length);
        if (lastFixedText) {
          spanElement.appendChild(document.createTextNode(lastFixedText));
        }
        if (newFixedPart) {
          const fixedSpan = document.createElement("span");
          fixedSpan.textContent = newFixedPart;
          fixedSpan.classList.add("just-fixed");
          spanElement.appendChild(fixedSpan);
        }

        if (fixedText.includes("チビの頃の自分") && aboutImage) {
          aboutImage.classList.add("is-active");
        }
      }

      if (activeText) {
        const activeSpan = document.createElement("span");
        activeSpan.textContent = activeText;
        activeSpan.classList.add(isSelectMode ? "typing-select" : "typing-active");
        spanElement.appendChild(activeSpan);
      }

      if (fixedText || activeText) {
        spanElement.appendChild(cursor);
        scrollToCenter(cursor);
      }

      let nextDelay = 45 + Math.random() * 25;
      if (isSelectMode) nextDelay = 200;
      if (activeText === "") {
        lastFixedText = fixedText;
        nextDelay = 110;
      }

      await sleep(nextDelay);
    }

    cursor.remove();
  };

  const startTypingVariation = async (data) => {
    isAboutTyping = true;

    if (aboutImage) {
      aboutImage.classList.remove("is-active");
    }

    if (aboutTextBox) {
      aboutTextBox.innerHTML = "";

      const h2 = document.createElement("h2");
      const h2Span = document.createElement("span");
      h2.appendChild(h2Span);
      h2.classList.add("is-visible");
      aboutTextBox.appendChild(h2);

      const pSpans = [];
      data.lines.forEach((lineSegments) => {
        const p = document.createElement("p");
        const pSpan = document.createElement("span");
        p.appendChild(pSpan);
        p.classList.add("is-visible");
        aboutTextBox.appendChild(p);
        pSpans.push({ span: pSpan, segments: lineSegments });
      });

      await typeLine(h2Span, buildSteps(data.title));
      await sleep(180);

      for (const item of pSpans) {
        await typeLine(item.span, buildSteps(item.segments));
        await sleep(130);
      }
    }

    isAboutTyping = false;
  };

  const renderNavMenu = () => {
    if (!aboutSubBtn) return;
    let menuHtml = '<div class="about-nav-container">';
    variationsData.forEach((item, index) => {
      const activeClass = index === currentAboutIdx ? "active" : "";
      menuHtml += `<button type="button" class="about-nav-btn ${activeClass}" data-index="${index}">（・${item.label}）</button>`;
    });
    menuHtml += "</div>";

    aboutSubBtn.innerHTML = menuHtml;

    aboutSubBtn.querySelectorAll(".about-nav-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const targetIdx = parseInt(btn.getAttribute("data-index"), 10);
        if (isAboutTyping || targetIdx === currentAboutIdx) return;

        currentAboutIdx = targetIdx;
        renderNavMenu();
        startTypingVariation(variationsData[currentAboutIdx]);
      });
    });
  };

  if (aboutSubBtn && aboutTextBox) {
    renderNavMenu();
  }

  let hasTypedAbout = false;
  const startAboutTyping = () => {
    if (hasTypedAbout) return;
    hasTypedAbout = true;
    startTypingVariation(variationsData[currentAboutIdx]);
  };

  // --------------------------------------------------
  // 8. 全画面スライド制御
  // --------------------------------------------------
  const sections = Array.from(document.querySelectorAll(".fade-section"));

  if (sections.length > 0) {
    const worksSectionIndex = sections.findIndex((sec) => sec.id === "works");
    let currentIndex = 0;
    let isAnimating = false;

    const timeline = [
      { selector: ".logo", delay: 3050 },
      { selector: ".logojp", delay: 3050 },
      { selector: ".hero-copy", delay: 450, isTyping: true },
      { selector: ".graphic-jp", delay: 3050 },
      { selector: ".book-design", delay: 3250 },
      { selector: ".graphic-design", delay: 3450 },
      { selector: ".photography", delay: 3650 },
      { selector: ".scroll-guide", delay: 3700 },
      { selector: ".scroll-jp", delay: 3750 },
      { selector: ".animation", delay: 3800 },
      { selector: ".photo-jp", delay: 3850 },
      { selector: ".book-jp", delay: 3900 },
      { selector: ".movie-jp", delay: 3950 },
      { selector: ".task-jp", delay: 4000 },
      { selector: ".about-jp ", delay: 4050 },
      { selector: ".what-am-i", delay: 4100 },
      { selector: ".hero-jp", delay: 4150 },
      { selector: ".first-name", delay: 5700 },
      { selector: ".last-name", delay: 5700 }
    ];

    const toggleAnims = (section, isVisible) => {
      if (!section) return;
      const targets = section.querySelectorAll(
        ".works-title, .works-desc, .works-line, .works-category a, .view-all, .work-card, .scrollbar, .scroll-text, " +
        ".about-title, .about-desc, .about-line, .about-sub, " +
        ".contact-title, .contact-desc, .contact-line, .accordion-btn"
      );
      targets.forEach((el) => el.classList[isVisible ? "add" : "remove"]("is-visible"));
    };

    const switchSection = (newIndex) => {
      isAnimating = true;

      if (currentIndex === 0 && newIndex !== 0) {
        document.body.classList.remove("is-hero-animating");
        if (heroCopyEl && originalHeroCopyText) {
          heroCopyEl.textContent = originalHeroCopyText;
        }
      }

      sections[currentIndex].classList.remove("is-active");
      toggleAnims(sections[currentIndex], false);

      document.querySelectorAll(".accordion-content").forEach((content) => {
        content.classList.remove("open");
        if (content.style.maxHeight) content.style.maxHeight = null;
      });
      document.querySelectorAll(".accordion-btn .plus").forEach((plus) => {
        plus.textContent = "+";
      });

      currentIndex = newIndex;
      sections[currentIndex].classList.add("is-active");

      updateHeaderState();

      setTimeout(() => {
        isAnimating = false;
        toggleAnims(sections[currentIndex], true);
        if (sections[currentIndex].id === "about") {
          setTimeout(startAboutTyping, 600);
        }
      }, 800);
    };

    document.querySelectorAll(".work-card a, .view-all").forEach((link) => {
      link.addEventListener("click", () => {
        sessionStorage.setItem("return_to_works_flag", "true");
      });
    });

    const startHeroAnimation = () => {
      currentIndex = 0;
      document.body.classList.add("is-hero-animating");
      updateHeaderState();

      sections.forEach((sec, idx) => {
        if (idx === 0) {
          sec.classList.add("is-active");
          toggleAnims(sec, true);
        } else {
          sec.classList.remove("is-active");
          toggleAnims(sec, false);
        }
      });

      const navItems = document.querySelectorAll(".nav-item");
      navItems.forEach((item, index) => {
        setTimeout(() => {
          item.classList.add("fade-in-now");
        }, 2650 + index * 90);
      });

      let typingWrapper = null;
      if (heroCopyEl) {
        heroCopyEl.textContent = "";
        typingWrapper = document.createElement("span");
        typingWrapper.className = "typing-wrapper";
        typingWrapper.textContent = "\u200B";
        heroCopyEl.appendChild(typingWrapper);
      }

      function typeWriter(element, wrapper, text, baseSpeed) {
        let i = 0;
        const spaceIndex = text.indexOf(" ");
        const pauseIndex = spaceIndex !== -1 ? spaceIndex + 2 : -1;

        if (!document.getElementById("typing-cursor-style")) {
          const style = document.createElement("style");
          style.id = "typing-cursor-style";
          style.innerHTML = `
            .typing-wrapper { position: relative; display: inline-block; }
            .typing-active::after { content: ""; position: absolute; left: 100%; margin-left: 20px; top: 50%; transform: translateY(-60%); background-color: currentColor; width: 10px; height: 0.8em; animation: cursorBlink 0.6s step-end infinite; }
            @keyframes cursorBlink { from, to { opacity: 1; } 50% { opacity: 0; } }
          `;
          document.head.appendChild(style);
        }
        wrapper.classList.add("typing-active");
        wrapper.textContent = "";

        function type() {
          if (i < text.length) {
            wrapper.textContent += text.charAt(i);
            let currentDelay = baseSpeed + (Math.random() * 40 - 20);
            const currentChar = text.charAt(i);
            if (currentChar === " ") currentDelay += 180;
            if (pauseIndex !== -1 && i === pauseIndex) currentDelay = 1000;
            else if (pauseIndex !== -1 && i > pauseIndex) {
              const step = i - pauseIndex;
              currentDelay = 10 + (180 - 10) * Math.pow(0.5, step - 1);
            }
            i++;
            setTimeout(type, currentDelay);
          } else {
            setTimeout(() => {
              wrapper.classList.remove("typing-active");
              const styleEl = document.getElementById("typing-cursor-style");
              if (styleEl) styleEl.remove();
            }, 900);
          }
        }
        type();
      }

      timeline.forEach((item) => {
        const targetElement = document.querySelector(item.selector);
        if (targetElement) {
          setTimeout(() => {
            targetElement.classList.add("fade-in-now");
            if (item.isTyping && targetElement === heroCopyEl && typingWrapper) {
              typeWriter(targetElement, typingWrapper, originalHeroCopyText, 85);
            }
          }, item.delay);
        }
      });

      setTimeout(() => {
        document.body.classList.remove("is-hero-animating");
      }, 7000);
    };

    const skipToWorks = () => {
      if (worksSectionIndex === -1) return;
      currentIndex = worksSectionIndex;
      document.body.classList.remove("is-hero-animating");
      updateHeaderState();

      document.querySelectorAll(".nav-item").forEach((item) => item.classList.add("fade-in-now"));
      timeline.forEach((item) => {
        const targetElement = document.querySelector(item.selector);
        if (targetElement) {
          targetElement.classList.add("fade-in-now");
          if (item.isTyping && targetElement.classList.contains("hero-copy")) {
            targetElement.textContent = originalHeroCopyText;
          }
        }
      });

      sections.forEach((sec, idx) => {
        if (idx === worksSectionIndex) {
          sec.classList.add("is-active");
          toggleAnims(sec, false);
        } else {
          sec.classList.remove("is-active");
          toggleAnims(sec, false);
        }
      });

      setTimeout(() => {
        if (sections[worksSectionIndex]) {
          toggleAnims(sections[worksSectionIndex], true);
        }
      }, 60);
    };

    const initPageRouting = () => {
      let isReload = false;

      try {
        const navEntries = performance.getEntriesByType("navigation");
        if (navEntries.length > 0) {
          isReload = navEntries[0].type === "reload";
        }
      } catch (e) {
        isReload = window.performance && window.performance.navigation && window.performance.navigation.type === 1;
      }

      if (isReload) {
        if (window.location.hash === "#works") {
          history.replaceState(null, null, " ");
        }
        startHeroAnimation();
        return;
      }

      const isBrowserBack = sessionStorage.getItem("return_to_works_flag") === "true";

      if ((window.location.hash === "#works" || isBrowserBack) && worksSectionIndex !== -1) {
        sessionStorage.removeItem("return_to_works_flag");
        skipToWorks();
      } else {
        startHeroAnimation();
      }
    };

    initPageRouting();

    window.addEventListener("hashchange", () => {
      if (window.location.hash === "#works" && currentIndex !== worksSectionIndex) {
        skipToWorks();
      }
    });

    // スクロールイベント
    window.addEventListener("wheel", (e) => {
      if (isAnimating || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const curSec = sections[currentIndex];

      if (e.deltaY > 30) {
        if (currentIndex === 0) {
          if (currentIndex < sections.length - 1) switchSection(currentIndex + 1);
          return;
        }
        if (curSec && curSec.scrollHeight > curSec.clientHeight && curSec.scrollTop + curSec.clientHeight < curSec.scrollHeight - 5) return;
        if (currentIndex < sections.length - 1) switchSection(currentIndex + 1);
      } else if (e.deltaY < -30) {
        if (curSec && currentIndex !== 0 && curSec.scrollTop > 5) return;
        if (currentIndex > 0) switchSection(currentIndex - 1);
      }
    });

    // タッチスワイプイベント
    let touchStartY = 0;
    let touchStartX = 0;

    window.addEventListener("touchstart", (e) => {
      touchStartY = e.touches[0].clientY;
      touchStartX = e.touches[0].clientX;
    }, { passive: true });

    window.addEventListener("touchend", (e) => {
      if (isAnimating) return;
      const touchEndY = e.changedTouches[0].clientY;
      const touchEndX = e.changedTouches[0].clientX;
      const deltaY = touchStartY - touchEndY;
      const deltaX = touchStartX - touchEndX;

      if (Math.abs(deltaY) > 40 && Math.abs(deltaY) > Math.abs(deltaX)) {
        const curSec = sections[currentIndex];
        if (deltaY > 0) {
          if (currentIndex === 0) {
            if (currentIndex < sections.length - 1) switchSection(currentIndex + 1);
            return;
          }
          if (curSec && curSec.scrollHeight > curSec.clientHeight && curSec.scrollTop + curSec.clientHeight < curSec.scrollHeight - 5) return;
          if (currentIndex < sections.length - 1) switchSection(currentIndex + 1);
        } else {
          if (curSec && currentIndex !== 0 && curSec.scrollTop > 5) return;
          if (currentIndex > 0) switchSection(currentIndex - 1);
        }
      }
    }, { passive: true });

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        const targetId = link.getAttribute("href");
        if (!targetId?.startsWith("#") || isAnimating) return;
        e.preventDefault();
        const tIdx = sections.indexOf(document.querySelector(targetId));
        if (tIdx !== -1 && tIdx !== currentIndex) switchSection(tIdx);
      });
    });

    const sectionObserver = new MutationObserver(() => updateHeaderState());
    sections.forEach((section) => {
      sectionObserver.observe(section, { attributes: true, attributeFilter: ["class"] });
    });
  }

  // --------------------------------------------------
  // 9. 3D Tilt 効果
  // --------------------------------------------------
  const aboutImg = document.querySelector(".about-image img");
  if (aboutImg) {
    aboutImg.addEventListener("mousemove", (e) => {
      const rect = aboutImg.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const maxRotate = 15;
      aboutImg.style.transform = `scale(1.04) rotateX(${-y * maxRotate}deg) rotateY(${x * maxRotate}deg)`;
    });
    aboutImg.addEventListener("mouseleave", () => {
      aboutImg.style.transition = "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.3s ease";
      aboutImg.style.transform = "scale(1) rotateX(0deg) rotateY(0deg)";
    });
    aboutImg.addEventListener("mouseenter", () => {
      aboutImg.style.transition = "box-shadow 0.3s ease";
    });
  }
});
