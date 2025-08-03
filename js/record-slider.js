const recordBody = document.querySelector('.record-body');
let currentIndex = 0;

const images = [
  { img: "img/case1_img.png", alt: "SI企業", title: "SIer企業", text: "1年で赤字プロジェクト0に" },
  { img: "img/case2_img.png", alt: "情報子会社", title: "情報子会社", text: "プロジェクト全体を標準化" },
  { img: "img/case3_img.png", alt: "製造業", title: "製造業", text: "一元化で稼働工数1/9に" },
  { img: "img/case4_img.png", alt: "小売業", title: "小売業", text: "在庫管理を大幅改善" },
  { img: "img/case5_img.png", alt: "金融業", title: "金融業", text: "データ分析効率UP" }
];

function createSlide() {
  recordBody.innerHTML = "";
  for (let i = 0; i < 3; i++) {
    const itemIndex = (currentIndex + i) % images.length;

    const box = document.createElement('div');
    box.classList.add('record-box');

    const img = document.createElement('img');
    img.src = images[itemIndex].img;
    img.alt = images[itemIndex].alt;

    const textDiv = document.createElement('div');
    textDiv.classList.add('record-text');

    const h4 = document.createElement('h4');
    h4.textContent = images[itemIndex].title;

    const p = document.createElement('p');
    p.textContent = images[itemIndex].text;

    textDiv.appendChild(h4);
    textDiv.appendChild(p);
    box.appendChild(img);
    box.appendChild(textDiv);
    recordBody.appendChild(box);
  }
}

function slideImages() {
  currentIndex = (currentIndex + 1) % images.length;
  createSlide();
}

setInterval(slideImages, 3000); // 3秒ごとにスライド
createSlide();
