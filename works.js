gsap.registerPlugin(Observer);
// じーさっぷ

/* 作品の情報 */
const works = [

  { category: "GRAPHIC", title: "MCD<br>department<br>postor", ja: "(ぐらふぃっく)", sub: "グラフィック作品", description: "私が思うコースの特徴である多様さをイメージした作品", image: "images/mcd.jpg", url: "work2.html",fontSize: "3.8vw" },
  { category: "GRAPHIC", title: "Apple<br>polisher展<br>DM", ja: "(ぐらふぃっく)", sub: "グラフィック作品", description: "油絵を描いている友人たちの展示会のDM", image: "images/apple.png", url: "work14.html",fontSize: "3.8vw" },
  { category: "GRAPHIC", title: "墨流し", ja: "(ぐらふぃっく)", sub: "グラフィック作品", description: "日本の伝統的な染め方である墨流しの工程を６つにわけてポスターにした。", image: "images/enjoy.png", url: "work9.html" },
  { category: "GRAPHIC", title: "Kando", ja: "(ぐらふぃっく)", sub: "グラフィック作品・パッケージ", description: "温度計をかんざしに見立ててパッケージデザインを作成した。", image: "images/ondzen.png", url: "work5.html" },
  { category: "GRAPHIC", title: "INUHARIKO", ja: "(ぐらふぃっく)", sub: "グラフィック作品・シルクスクリーン", description: "日本の郷土玩具である犬張子を幾何学的に表した作品", image: "images/inude.png", url: "work8.html",fontSize: "3.8vw" },
  { category: "GRAPHIC", title: "祈れない手", ja: "(ぐらふぃっく)", sub: "銅版画", description: "祈ろうとしていますが、なかなか祈れない様子を描いた作品", image: "images/.png", url: "mcdpostor.html" },
  { category: "GRAPHIC", title: "丈山苑", ja: "(ぐらふぃっく)", sub: "グラフィック作品・パンフレット", description: "安城市にある丈山苑の架空のパンフレット", image: "images/pan.png", url: "work11.html" },
  { category: "PHOTO", title: "懐影", ja: "(しゃしん)", sub: "写真・アーカイブ", description: "光と影に注目して撮影した写真組。", image: "images/sya.png", url: "work3.html" },
  { category: "PHOTO", title: "面影", ja: "(しゃしん)", sub: "アナログ写真", description: "曖昧な方ちぬ魅力を感じる。今回はその曖昧性に着目して写真を撮影し作品とした。", image: "images/aimai2.jpg", url: "work13.html",fontSize: "3.8vw" },
  { category: "PHOTO", title: "まだ、覚えている。", ja: "(しゃしん)", sub: "デジタル", description: "複数の媒体や工程を介して写真を繰り返し変換した写真を記憶と重ねあせ、時か経つほどに曖昧になっていく記憶の輪郭を写真集として表現した作品", image: "images/mori2.png", url: "work15.html" ,fontSize: "3.3vw" },
  { category: "ANIMATION", title: "Turn.<br>Circle.<br>Process.", ja: "(あにめ)", sub: "AfterEffects", description: "回る。丸。を大きな枠組みに捉えて制作した。", video: "images/jaguti.mp4", url: "work4.html" },
  { category: "ANIMATION", title: "O", ja: "(あにめ)", sub: "コマ撮りアニメーション", description: "めぐる悪夢をテーマに制作した作品。", video: "images/komadori.mp4", url: "work6.html" },
　{ category: "BOOK", title: "10×10", ja: "(ほん)", sub: "装丁", description: "春休み課題、自分の興味のあることを10個の項目取り上げた", image: "images/1010.jpeg", url: "work12.html" },
  { category: "BOOK", title: "盗視", ja: "(ほん)", sub: "ファウンドフォト・装丁", description: "見られる側に着目した新聞紙の写真のみで作った写真集。", image: "images/tousi.png", url: "work10.html" },
  { category: "BOOK", title: "不純文学", ja: "(ほん)", sub: "ブックデザイン・装丁", description: "一ページ一物語の不思議な本をリデザインした。", image: "images/hujunn.png", url: "work7.html" },
  { category: "BOOK", title: "はなごよみ", ja: "(ほん)", sub: "アートブック・装丁", description: "四季のめぐりを製本方法と色によって表した作品", image: "images/hanaa.png", url: "work1.html" }

];

/* ELEMENTS */
const categoryEl = document.getElementById("category");
const titleEl = document.getElementById("title");

const subTitleEl = document.getElementById("subTitle");
const descriptionEl = document.getElementById("description");
const detailLinkEl = document.getElementById("detailLink");
const imageEl = document.getElementById("workImage");
const videoEl = document.getElementById("workVideo");
const graphicWrap = document.querySelector(".graphic-wrap");
const pickerEl = document.getElementById("picker");
const navButtons = document.querySelectorAll(".nav-btn");
const footerProgressEl = document.getElementById("footerProgress");

let current = 0;
let isAnimating = false;
const itemHeight = 60;

/* INITIALIZE */
works.forEach((w, i) => {
  const li = document.createElement("li");
  li.innerHTML = `${w.title.replace(/<br>/g, ' ')}`;
  li.addEventListener("click", () => {
    if (current !== i && !isAnimating) {
      const dir = i > current ? 1 : -1;
      current = i;
      updateScene(dir);
    }
  });
  pickerEl.appendChild(li);
});

const items = document.querySelectorAll("#picker li");
gsap.set(items, { yPercent: -50 });

navButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (isAnimating) return;
    const targetIndex = works.findIndex(w => w.category === btn.getAttribute("data-target"));
    if (targetIndex !== -1 && targetIndex !== current) {
      const dir = targetIndex > current ? 1 : -1;
      current = targetIndex;
      updateScene(dir);
    }
  });
});

/* CORE FUNCTIONS */
function updateAllElements(duration = 0.45) {
  const w = works[current];
  if (footerProgressEl) footerProgressEl.textContent = `${String(current + 1).padStart(2, '0')} / ${String(works.length).padStart(2, '0')}`;
  navButtons.forEach(btn => btn.classList.toggle("active", btn.getAttribute("data-target") === w.category));

  items.forEach((item, i) => {
    let offset = i - current;
    if (offset > works.length / 2) offset -= works.length;
    if (offset < -works.length / 2) offset += works.length;
    const isVisible = Math.abs(offset) <= 2;
    gsap.to(item, { y: offset * itemHeight, opacity: isVisible ? (1 - Math.abs(offset) * 0.3) : 0, duration: duration, ease: "power2.out", overwrite: "auto" });
    item.classList.toggle("active", offset === 0);
    item.classList.toggle("adjacent", Math.abs(offset) === 1);
  });
}

function updateScene(dir) {
  isAnimating = true;
  const w = works[current];
  updateAllElements(0.45);

  const tl = gsap.timeline({ onComplete: () => { isAnimating = false; } });
  tl.to([titleEl, subTitleEl, descriptionEl, detailLinkEl], { opacity: 0, y: dir > 0 ? -30 : 30, duration: 0.2 });
  tl.to(graphicWrap, { opacity: 0, scale: 0.96, duration: 0.2 }, "<");

  tl.add(() => {
    if (categoryEl) categoryEl.textContent = `(${w.category})`;
    titleEl.innerHTML = w.title;
    subTitleEl.textContent = w.sub;
    descriptionEl.textContent = w.description;
    detailLinkEl.href = w.url;

    if (w.fontSize) {
      titleEl.style.setProperty("font-size", w.fontSize, "important");
    } else {
      titleEl.style.setProperty("font-size", "4.8vw", "important");
    }

    if (w.video) {
      imageEl.style.display = "none";
      videoEl.style.display = "block";
      videoEl.src = w.video; // ソースを直接指定
      videoEl.load();
      videoEl.play();
    } else {
      imageEl.style.display = "block";
      videoEl.style.display = "none";
      imageEl.src = w.image;
    }

    // 枠のサイズをコンテンツに即時フィットさせるためのリセット
    gsap.set(graphicWrap, { clearProps: "width,height" });
    gsap.set([titleEl, subTitleEl, descriptionEl, detailLinkEl], { y: dir > 0 ? 30 : -30 });
  });

  tl.to(graphicWrap, { opacity: 1, scale: 1, duration: 0.45 });
  tl.to([titleEl, subTitleEl, descriptionEl, detailLinkEl], { opacity: 1, y: 0, duration: 0.45 }, "<");
}

function initImageParallax() {
  const centerCol = document.querySelector(".center-col");
  if (!centerCol || window.innerWidth <= 1024) return;
  centerCol.addEventListener("mousemove", (e) => {
    if (isAnimating) return;
    const { left, top, width, height } = centerCol.getBoundingClientRect();
    gsap.to(graphicWrap, { x: ((e.clientX - left) / width - 0.5) * 30, y: ((e.clientY - top) / height - 0.5) * 30, rotationY: ((e.clientX - left) / width - 0.5) * 10, rotationX: -((e.clientY - top) / height - 0.5) * 10, duration: 0.4, ease: "power2.out", overwrite: "auto" });
  });
  centerCol.addEventListener("mouseleave", () => {
    gsap.to(graphicWrap, { x: 0, y: 0, rotationX: 0, rotationY: 0, duration: 0.5, ease: "power3.out", overwrite: "auto" });
  });
}

/* LOAD & INPUT */
window.addEventListener("load", () => {
  // URLの「#」以降を取得（例: "work2.html" や "GRAPHIC"）
  const hash = window.location.hash.replace("#", "");

  if (hash) {
    // 1. まず配列内の「url」プロパティとURLのハッシュが一致する作品がないか探す
    let targetIndex = works.findIndex(w => w.url === hash);

    // 2. 見つからなければ、従来通りカテゴリー名（GRAPHICなど）で探す
    if (targetIndex === -1) {
      targetIndex = works.findIndex(w => w.category === hash);
    }

    // 一致するものが見つかった場合は、インデックスを現在の位置（current）に上書き
    if (targetIndex !== -1) {
      current = targetIndex;
    }
  }

  // 最初に対象となるスライダー位置（中心の文字や画像）をセット
  updateScene(0);

  // 【超重要】読み込み直後は左側のリストアイテムの位置がズレやすいため、
  // アニメーション時間0秒でリストの並び順（高低差）を強制リセットします
  updateAllElements(0);

  // マウス追従パララックスの初期化
  initImageParallax();
});


window.addEventListener("keydown", (e) => {
  if (isAnimating) return;
  if (e.key === "ArrowDown") { current = (current + 1) % works.length; updateScene(1); }
  else if (e.key === "ArrowUp") { current = (current - 1 + works.length) % works.length; updateScene(-1); }
});

/* ── 修正：スマホの時はスクロール切り替えを完全無効化する設定 ── */
Observer.create({
  target: window,
  type: "wheel,touch,pointer",
  wheelSpeed: 0.8,
  tolerance: 35,
  onDown: () => {
    if (window.innerWidth <= 767) return; // 💡画面幅767px以下の時はここで処理をストップ！
    if (!isAnimating) { current = (current + 1) % works.length; updateScene(1); }
  },
  onUp: () => {
    if (window.innerWidth <= 767) return; // 💡画面幅767px以下の時はここで処理をストップ！
    if (!isAnimating) { current = (current - 1 + works.length) % works.length; updateScene(-1); }
  }
});


// スマホ用：アクティブな作品ボタンを再度タップで詳細ページへ遷移
(function() {
  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.getElementById('picker');
    if (!picker) return;

    // クリック（タップ）イベントをキャッチ
    picker.addEventListener('click', (e) => {
      // 画面幅がスマホサイズ（767px以下）のときだけ処理を行う
      if (window.innerWidth > 767) return;

      // タップされた要素、またはその親の li 要素を取得
      const li = e.target.closest('li');
      if (!li) return;

      // 💡重要：タップされる「前」の時点で、すでに active クラスを持っていたか判定
      const isAlreadyActive = li.classList.contains('active');

      if (isAlreadyActive) {
        // すでに選択されている（青背景の）ボタンをもう一度押した場合（2回目）
        // 既存のJS処理が一瞬走るのを待ってから、詳細ボタンを自動でクリックさせる
        setTimeout(() => {
          const detailBtn = document.querySelector('.detail-btn');
          if (detailBtn) {
            detailBtn.click(); // 「もっと詳しく」ボタンのリンク移動（またはイベント）をそのまま発火
          }
        }, 50); // 0.05秒だけ待つ（バグ防止）
      }
    }, { capture: true }); // 既存のJSより先にクラスの状態を判定するために capture を true に設定
  });
})();
