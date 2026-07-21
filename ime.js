const typingText = document.getElementById("typing-text");

const words = [

  {
    type: "normal",
    text: "This is a portfolio."
  },

  {
    type: "normal",
    text: "Graphic Design？"
  },

  {
    type: "normal",
    text: "Oh... damn, life really sucks so for."
  },

  {
    type: "normal",
    text: "What's is this？"
  },


  {
    type: "normal",
    text: "Hello!!"
  },

  {
    type: "normal",
    text: "I wanna live while feeling truly alive."
  },


  {
    type: "normal",
    text: "Nice to meet you!!😄😎"
  },

  {
    type: "normal",
    text: "I'm always feeling blue..."
  },


  {
    type: "normal",
    text: "Hey!! click &copy;!!"
  },

  {
    type: "normal",
    text: "🎮😁🖐️👊😎"
  },

  {
    type: "normal",
    text: "I think we should enjoy the present moment."
  },

  {
    type: "ime",
    sequence: [

      "d",
      "で",
      "でz",
      "でざ",
      "でざい",
      "でざいn",
      "でざいん",
      "デザイン",
      "デザインtt",
      "デザインって",
      "デザインってn",
      "デザインってなn",
      "デザインってなんn",
      "デザインってなんなn",
      "デザインってなんなん？？"
    ]
  },

  {
    type: "ime",
    sequence: [

      "z",
      "ず",
      "ずt",
      "ずっt",
      "ずっと",
      "ずっとn",
      "ずっとね",
      "ずっとねm",
      "ずっとねむ",
      "ずっとねむk",
      "ずっとねむく",
      "ずっとねむくt",
      "ずっとねむくて",
      "ずっと眠くてわ",
      "ずっと眠くてわr",
      "ずっと眠くてわら",
      "ずっと眠くてわらえ",
      "ずっと眠くてわらえr",
      "ずっと眠くてわらえる",
      "ずっと眠くて笑える.",
      "ずっと眠くて笑える..",
      "ずっと眠くて笑える..."
    ]
  },


  {
    type: "ime",
    sequence: [
      "s",
      "さいk",
      "さいきn",
      "さいきん",
      "最近、ty",
      "最近、ちゅうy",
      "最近、ちゅうや",
      "最近、昼夜gy",
      "最近、昼夜ぎゃk",
      "最近、昼夜ぎゃくt",
      "最近、昼夜ぎゃくてn",
      "最近、昼夜ぎゃくてん",
      "最近、昼夜逆転s",
      "最近、昼夜逆転しt",
      "最近、昼夜逆転してし",
      "最近、昼夜逆転してしm",
      "最近、昼夜逆転してしまっt",
      "最近、昼夜逆転してしまった..."

    ]
  }

];

let wordIndex = 0;
// 今がどの番の文章かをそくていして

function sleep(ms){
  return new Promise(resolve => setTimeout(resolve, ms));
}
// 文章が全部打ち終わるまで次の文に行かない

async function typeWord(word){

  typingText.textContent = "";

  for(let i = 0; i < word.length; i++){
    typingText.textContent += word[i];
    await sleep(90);
    // 文字の打つ速さ
  }
}

async function deleteWord(){
  while(typingText.textContent.length > 0){
    typingText.textContent =
      typingText.textContent.slice(0,-1);
    await sleep(50);
  }
}
// 文字を消す速度


async function loop(){
  while(true){
    const current = words[wordIndex];
    if(current.type === "normal"){
      await typeWord(current.text);
    }else{
      await playIME(current.sequence);
    }
    await sleep(2000);
    await deleteWord();
    wordIndex =
      (wordIndex + 1) % words.length;
  }
}

loop();
// ずっとループ
async function playIME(sequence){
  for(const frame of sequence){
    typingText.textContent = frame;
    await sleep(120);
  }

}
