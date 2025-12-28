let spriteSheet;
let spriteSheet2;
let spriteSheet3;
let spriteSheetJump;
let spriteSheetGuanGong;
let spriteSheet6;
let totalFrames = 6;
let totalFrames3 = 8;
let totalFramesJump = 5;
let totalFramesGuanGong = 7;
let totalFrames6 = 5;
let currentFrame = 0;
let currentFrame2 = 0;
let currentFrame3 = 0;
let currentFrameJump = 0;
let currentFrameGuanGong = 0;
let currentFrame6 = 0;
let frameWidth, frameHeight;
let frameWidth2, frameHeight2;
let frameWidth3, frameHeight3;
let frameWidthJump, frameHeightJump;
let frameWidthGuanGong, frameHeightGuanGong;
let frameWidth6, frameHeight6;
let playerX, playerY, playerSpeed = 5;
let playerDirection = 1;
let vy = 0;
let gravity = 1;
let questionsLevel1 = [
  { q: "Apple 是什麼水果？\n(A) 蘋果 (B) 香蕉 (C) 橘子", h: "紅色的，圓圓的", a: "A" },
  { q: "Banana 是什麼水果？\n(A) 葡萄 (B) 香蕉 (C) 西瓜", h: "黃色的，彎彎的", a: "B" },
  { q: "Orange 是什麼水果？\n(A) 檸檬 (B) 草莓 (C) 橘子", h: "橘色的，酸酸甜甜", a: "C" },
  { q: "Grape 是什麼水果？\n(A) 葡萄 (B) 鳳梨 (C) 芒果", h: "紫色的，一串一串", a: "A" },
  { q: "Lemon 是什麼水果？\n(A) 櫻桃 (B) 檸檬 (C) 梨子", h: "黃色的，很酸", a: "B" }
];
let questionsLevel2 = [
  { q: "Dog 是什麼動物？\n(A) 貓 (B) 狗 (C) 鳥", h: "會汪汪叫", a: "B" },
  { q: "Cat 是什麼動物？\n(A) 貓 (B) 魚 (C) 豬", h: "會喵喵叫", a: "A" },
  { q: "Bird 是什麼動物？\n(A) 貓 (B) 狗 (C) 鳥", h: "會在天上飛", a: "C" }
];
let questions = questionsLevel1;
let currentQ = 0;
let availableQuestions = [];
let btnA, btnB, btnC, restartBtn, startBtn;
let feedback = "";
let particles = [];
let gameState = 'LOADING'; // 'LOADING', 'START', 'PLAY', or 'WIN'
let score = 0;
let winningScore = 5; // 答對幾題通關
let winFrame = 0;
let loadingProgress = 0;
let loadingDuration = 120; // 載入動畫持續時間 (影格)
let level = 1; // 目前關卡

function preload() {
  spriteSheet = loadImage('1/6.png');
  spriteSheet2 = loadImage('2/打.png');
  spriteSheet3 = loadImage('3/打打.png');
  spriteSheetJump = loadImage('4/跳.png');
  spriteSheetGuanGong = loadImage('5/關公.png');
  spriteSheet6 = loadImage('6/5.png');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  playerX = width / 2;
  playerY = height / 2;
  // 根據圖片寬度與總張數計算單一影格寬度
  frameWidth = spriteSheet.width / totalFrames;
  frameHeight = spriteSheet.height;

  frameWidth2 = spriteSheet2.width / totalFrames;
  frameHeight2 = spriteSheet2.height;

  frameWidth3 = spriteSheet3.width / totalFrames3;
  frameHeight3 = spriteSheet3.height;

  frameWidthJump = spriteSheetJump.width / totalFramesJump;
  frameHeightJump = spriteSheetJump.height;

  frameWidthGuanGong = spriteSheetGuanGong.width / totalFramesGuanGong;
  frameHeightGuanGong = spriteSheetGuanGong.height;

  frameWidth6 = spriteSheet6.width / totalFrames6;
  frameHeight6 = spriteSheet6.height;

  resetQuestionPool();
  pickNextQuestion();

  // 建立輸入框與按鈕
  btnA = createButton('(A)');
  btnA.position(width / 2 - 150, height - 80);
  btnA.mousePressed(() => checkAnswer('A'));
  styleButton(btnA);
  btnA.hide(); // 一開始先隱藏

  btnB = createButton('(B)');
  btnB.position(width / 2 - 50, height - 80);
  btnB.mousePressed(() => checkAnswer('B'));
  styleButton(btnB);
  btnB.hide(); // 一開始先隱藏

  btnC = createButton('(C)');
  btnC.position(width / 2 + 50, height - 80);
  btnC.mousePressed(() => checkAnswer('C'));
  styleButton(btnC);
  btnC.hide(); // 一開始先隱藏

  restartBtn = createButton('重新開始');
  restartBtn.position(width / 2 + 150, height - 80);
  restartBtn.mousePressed(resetGame);
  restartBtn.style('font-size', '18px');
  restartBtn.style('padding', '10px 20px');
  restartBtn.style('background-color', '#2c3e50');
  restartBtn.style('color', 'white');
  restartBtn.style('border', 'none');
  restartBtn.style('border-radius', '10px');
  restartBtn.style('cursor', 'pointer');
  restartBtn.mouseOver(() => restartBtn.style('background-color', '#34495e'));
  restartBtn.mouseOut(() => restartBtn.style('background-color', '#2c3e50'));
  restartBtn.hide(); // 一開始先隱藏

  // 建立開始遊戲按鈕
  startBtn = createButton('開始遊戲');
  startBtn.position(width / 2 - 60, height / 2 + 50);
  startBtn.mousePressed(startGame);
  startBtn.style('font-size', '24px');
  startBtn.style('padding', '15px 30px');
  startBtn.style('background-color', '#27ae60');
  startBtn.style('color', 'white');
  startBtn.style('border', 'none');
  startBtn.style('border-radius', '10px');
  startBtn.style('cursor', 'pointer');
  startBtn.mouseOver(() => startBtn.style('background-color', '#2ecc71'));
  startBtn.mouseOut(() => startBtn.style('background-color', '#27ae60'));
  startBtn.hide(); // 等待載入完成後再顯示
}

function styleButton(btn) {
  btn.style('font-size', '18px');
  btn.style('padding', '10px 20px');
  btn.style('background-color', '#e67e22');
  btn.style('color', 'white');
  btn.style('border', 'none');
  btn.style('border-radius', '10px');
  btn.style('cursor', 'pointer');
}

function draw() {
  if (level === 2) {
    // --- 第二關場景：恐怖墓園 (豐富版) ---
    // 1. 天空 (深紫色到暗紅色的漸層)
    let c1 = color(10, 5, 20); // 深夜紫黑
    let c2 = color(60, 20, 40); // 暗紅
    for (let y = 0; y < height / 2 + 75; y++) {
      let n = map(y, 0, height / 2 + 75, 0, 1);
      let newc = lerpColor(c1, c2, n);
      stroke(newc);
      line(0, y, width, y);
    }
    noStroke();

    // 2. 星星 (使用固定算法產生，避免閃爍)
    fill(255);
    for (let i = 0; i < 100; i++) {
      let sx = (i * 97 + 31) % width;
      let sy = (i * 67 + 11) % (height / 2 + 50);
      let sSize = (i % 3) + 1;
      let alpha = 150 + 100 * sin(frameCount * 0.05 + i); // 閃爍效果
      fill(255, 255, 200, alpha);
      circle(sx, sy, sSize);
    }

    // 3. 遠景山脈 (剪影)
    fill(15, 10, 20);
    beginShape();
    vertex(0, height / 2 + 75);
    vertex(0, height / 2 - 50);
    vertex(width * 0.2, height / 2 - 150);
    vertex(width * 0.4, height / 2 - 80);
    vertex(width * 0.6, height / 2 - 180);
    vertex(width * 0.8, height / 2 - 100);
    vertex(width, height / 2 - 120);
    vertex(width, height / 2 + 75);
    endShape(CLOSE);

    // 血月
    fill(200, 50, 50);
    circle(width - 150, 100, 80);
    // 月亮光暈
    for(let r = 80; r < 150; r += 10) {
        fill(200, 50, 50, map(r, 80, 150, 50, 0));
        circle(width - 150, 100, r);
    }

    // 5. 蝙蝠 (動態)
    fill(0);
    for(let i = 0; i < 5; i++) {
        let bx = (frameCount * (2 + i * 0.5) + i * 200) % (width + 200) - 100;
        let by = 100 + sin(frameCount * 0.05 + i) * 50 + i * 30;
        // 簡單蝙蝠形狀
        beginShape();
        vertex(bx, by);
        vertex(bx - 15, by - 10);
        vertex(bx - 5, by + 5);
        vertex(bx, by + 10);
        vertex(bx + 5, by + 5);
        vertex(bx + 15, by - 10);
        endShape(CLOSE);
    }

    // 6. 遠景枯樹 (剪影) - 增加數量
    fill(10, 5, 5);
    // 左側樹群
    beginShape();
    vertex(50, height/2 + 75); vertex(60, height/2 - 20); vertex(30, height/2 - 60);
    vertex(65, height/2 - 30); vertex(80, height/2 - 90); vertex(95, height/2 - 30);
    vertex(130, height/2 - 50); vertex(100, height/2 + 75);
    endShape(CLOSE);
    
    // 增加一棵樹
    beginShape();
    vertex(250, height/2 + 75); vertex(260, height/2 - 40); vertex(230, height/2 - 80);
    vertex(265, height/2 - 50); vertex(280, height/2 - 110); vertex(295, height/2 - 50);
    vertex(330, height/2 - 70); vertex(300, height/2 + 75);
    endShape(CLOSE);

    // 右側樹群
    beginShape();
    vertex(width - 150, height/2 + 75); vertex(width - 140, height/2 - 40);
    vertex(width - 180, height/2 - 80); vertex(width - 135, height/2 - 50);
    vertex(width - 120, height/2 - 120); vertex(width - 105, height/2 - 50);
    vertex(width - 60, height/2 - 70); vertex(width - 100, height/2 + 75);
    endShape(CLOSE);

    // 7. 地板
    fill(25, 20, 25);
    rect(0, height / 2 + 75, width, height);
    
    // 地板細節 (草叢)
    fill(15, 10, 15);
    for(let i = 0; i < width; i+= 50) {
        triangle(i, height/2 + 75, i+10, height/2 + 65, i+20, height/2 + 75);
        triangle(i+25, height/2 + 75, i+35, height/2 + 60, i+45, height/2 + 75);
    }

    // 8. 柵欄 (剪影)
    stroke(0);
    strokeWeight(4);
    for(let x = 0; x < width; x += 80) {
        line(x, height/2 + 75, x, height/2 - 20); // 柱子
        line(x, height/2 - 20, x - 5, height/2 - 30); // 尖端左
        line(x, height/2 - 20, x + 5, height/2 - 30); // 尖端右
    }
    line(0, height/2 + 20, width, height/2 + 20); // 橫桿
    line(0, height/2 + 60, width, height/2 + 60); // 橫桿
    noStroke();

    // 9. 墓碑 (保留並優化)
    fill(60, 60, 70);
    rect(200, height/2 + 25, 50, 50, 20, 20, 0, 0);
    fill(50, 50, 60);
    rect(350, height/2 + 35, 40, 40, 10, 10, 0, 0);
    fill(55, 55, 65);
    rect(width - 300, height/2 + 15, 60, 60, 5, 5, 0, 0);
    
    // 墓碑文字/十字架
    stroke(30);
    strokeWeight(3);
    line(225, height/2 + 35, 225, height/2 + 55);
    line(215, height/2 + 40, 235, height/2 + 40);
    
    line(width - 270, height/2 + 25, width - 270, height/2 + 55);
    line(width - 285, height/2 + 35, width - 255, height/2 + 35);
    noStroke();

    // 10. 鬼火 (Will-o'-the-wisps)
    for(let i = 0; i < 8; i++) {
        let t = frameCount * 0.01 + i * 100;
        let wx = map(noise(t), 0, 1, 0, width);
        let wy = height/2 + 50 + map(noise(t + 50), 0, 1, -40, 20);
        fill(100, 255, 200, 100);
        circle(wx, wy, 5 + 5 * sin(frameCount * 0.1));
        fill(100, 255, 200, 30);
        circle(wx, wy, 15 + 10 * sin(frameCount * 0.1));
    }

    // 11. 詭異的霧氣 (動態)
    fill(150, 150, 180, 20);
    let fogOffset = frameCount * 0.5;
    ellipse((fogOffset) % (width + 400) - 200, height/2 + 75, 400, 60);
    ellipse((fogOffset + 500) % (width + 400) - 200, height/2 + 60, 300, 50);
    ellipse((fogOffset + 250) % (width + 400) - 200, height/2 + 80, 500, 70);

    // 紅眼 (隨機閃爍)
    if (frameCount % 200 > 100) {
        fill(255, 0, 0, 150);
        circle(150, height/2 + 50, 4);
        circle(165, height/2 + 50, 4);
    }
    
    // 另一組紅眼
    if (frameCount % 300 < 50) {
        fill(255, 0, 0, 150);
        circle(width - 100, height/2 + 60, 3);
        circle(width - 90, height/2 + 60, 3);
    }

    // 關公動畫 (顯示在左邊) - 只有接近時才動作
    let guanX = width / 2 - 500;
    let guanY = height / 2 + 75 - frameHeight;
    let dGuan = dist(playerX, playerY, guanX + frameWidth / 2, guanY + frameHeight / 2);

    if (dGuan < 300 && frameCount % 5 === 0) {
      currentFrameGuanGong = (currentFrameGuanGong + 1) % totalFramesGuanGong;
    }
    let sxGuan = currentFrameGuanGong * frameWidthGuanGong;
    // 繪製在左側 (x=50)，站在地板上
    image(spriteSheetGuanGong, guanX, guanY, frameWidth, frameHeight, sxGuan, 0, frameWidthGuanGong, frameHeightGuanGong);

    // 檔案6 動畫 (顯示在右邊) - 只有接近時才動作
    let char6X = width / 2 + 400;
    let char6Y = height / 2 + 75 - frameHeight;
    let d6 = dist(playerX, playerY, char6X + frameWidth / 2, char6Y + frameHeight / 2);

    if (d6 < 300 && frameCount % 10 === 0) {
      currentFrame6 = (currentFrame6 + 1) % totalFrames6;
    }
    let sx6 = currentFrame6 * frameWidth6;
    image(spriteSheet6, char6X, char6Y, frameWidth, frameHeight, sx6, 0, frameWidth6, frameHeight6);
  } else {
    // --- 第一關場景：黃昏學校 (原本的程式碼) ---
  // 繪製天空 (夕陽漸層)
  let c1 = color('#2c3e50'); // 深藍
  let c2 = color('#e67e22'); // 橘紅
  for (let y = 0; y < height / 2 + 75; y++) {
    let n = map(y, 0, height / 2 + 75, 0, 1);
    let newc = lerpColor(c1, c2, n);
    stroke(newc);
    line(0, y, width, y);
  }
  
  noStroke();

  // 繪製夕陽
  fill(255, 100, 50, 150);
  circle(width / 2, height / 2 + 100, 200);

  // 繪製遠處的山 (剪影)
  fill('#2d3436');
  triangle(100, height / 2 + 75, 300, height / 2 - 150, 500, height / 2 + 75);
  triangle(400, height / 2 + 75, 700, height / 2 - 200, 1000, height / 2 + 75);

  // 繪製地板 (操場跑道)
  fill('#556B2F'); // 深綠草地
  rect(0, height / 2 + 75, width, height);
  
  // 跑道
  fill('#A0522D'); // 紅土跑道
  rect(0, height / 2 + 120, width, 150);
  stroke(255, 200);
  strokeWeight(2);
  line(0, height / 2 + 120, width, height / 2 + 120);
  line(0, height / 2 + 170, width, height / 2 + 170);
  line(0, height / 2 + 220, width, height / 2 + 220);
  line(0, height / 2 + 270, width, height / 2 + 270);
  noStroke();

  // 繪製學校建築
  let buildW = 600;
  let buildH = 350;
  let buildX = width / 2 - buildW / 2;
  let buildY = height / 2 + 75 - buildH;

  // 主建築 (夕陽下的顏色)
  fill('#A0522D'); // 較深的褐色牆壁
  rect(buildX, buildY, buildW, buildH);
  
  // 屋頂
  fill('#3E2723'); // 深黑褐色屋頂
  triangle(buildX - 20, buildY, buildX + buildW + 20, buildY, width / 2, buildY - 120);
  
  // 門
  fill('#2c3e50');
  rect(width / 2 - 40, buildY + buildH - 100, 80, 100);
  
  // 窗戶 (亮燈)
  fill('#F1C40F'); // 黃色燈光
  let winSize = 50;
  let gap = 40;
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 3; j++) {
      // 避開門的位置
      if (j === 2 && (i === 2)) continue;
      rect(buildX + 60 + i * (winSize + gap), buildY + 50 + j * (winSize + gap), winSize, winSize);
    }
  }

  // 時鐘
  fill(200);
  circle(width / 2, buildY - 50, 60);
  stroke(0);
  strokeWeight(3);
  line(width / 2, buildY - 50, width / 2, buildY - 70); // 指針
  line(width / 2, buildY - 50, width / 2 + 15, buildY - 50);
  noStroke();

  // 旗桿與旗幟
  fill(50);
  rect(buildX - 100, buildY + buildH - 300, 10, 300);
  fill('#C0392B'); // 深紅旗幟
  triangle(buildX - 90, buildY + buildH - 300, buildX - 30, buildY + buildH - 280, buildX - 90, buildY + buildH - 260);

  // 裝飾樹木 (剪影)
  fill('#145A32'); // 深綠
  ellipse(buildX - 150, buildY + buildH, 150, 200);
  ellipse(buildX + buildW + 150, buildY + buildH, 180, 220);

  // 繪製雲朵 (夕陽色)
  fill(255, 200, 200, 150);
  ellipse(200, 100, 60, 40);
  ellipse(240, 120, 70, 50);
  ellipse(width - 300, 150, 80, 50);
  }

  let isMoving = false;
  let isJumping = playerY < height / 2;

  // 計算角色 2 與 3 的位置與中心點
  let char2H = frameHeight3 * 2;
  let char2W = frameWidth2 * (char2H / frameHeight2);
  let char2X = width / 2 - frameWidth / 2 - char2W - 300;
  let char2Y = height / 2 - frameHeight3;
  
  let char3W = frameWidth3 * 2;
  let char3H = frameHeight3 * 2;
  let char3X = width / 2 + frameWidth / 2 + 300;
  let char3Y = height / 2 - frameHeight3;

  if (gameState === 'PLAY') {
    
    // 重力與跳躍物理模擬
    playerY += vy;
    if (playerY < height / 2) {
      vy += gravity;
    } else {
      vy = 0;
      playerY = height / 2;
    }
    isJumping = playerY < height / 2;

    if (keyIsDown(UP_ARROW) && !isJumping) {
      vy = -20;
    }
    if (keyIsDown(RIGHT_ARROW)) {
      playerDirection = 1;
      playerX += playerSpeed;
      isMoving = true;
    } else if (keyIsDown(LEFT_ARROW)) {
      playerDirection = -1;
      playerX -= playerSpeed;
      isMoving = true;
    }

    // 每 10 個影格更新一次動畫 (控制速度)
    if (frameCount % 10 === 0) {
      if (isMoving) {
        currentFrame = (currentFrame + 1) % totalFrames;
      }
      if (isJumping) {
        currentFrameJump = (currentFrameJump + 1) % totalFramesJump;
      }
      
      if (level === 1) {
        // 只有當主角靠近時才播放動畫 (距離小於 300)
        let d2 = dist(playerX, playerY, char2X + char2W / 2, char2Y + char2H / 2);
        if (d2 < 300) {
          currentFrame2 = (currentFrame2 + 1) % totalFrames;
        }
        let d3 = dist(playerX, playerY, char3X + char3W / 2, char3Y + char3H / 2);
        if (d3 < 300) {
          currentFrame3 = (currentFrame3 + 1) % totalFrames3;
        }
      }
    }
  }

  let sx = currentFrame * frameWidth;
  let sx2 = currentFrame2 * frameWidth2;
  let sx3 = currentFrame3 * frameWidth3;
  let sxJump = currentFrameJump * frameWidthJump;
  
  // 在畫面中間繪製動畫
  // image(img, dx, dy, dWidth, dHeight, sx, sy, sWidth, sHeight)
  push();
  translate(playerX, playerY);
  scale(playerDirection, 1);
  if (isJumping) {
    image(spriteSheetJump, -frameWidthJump / 2, -frameHeightJump / 2, frameWidthJump, frameHeightJump, sxJump, 0, frameWidthJump, frameHeightJump);
  } else {
    image(spriteSheet, -frameWidth / 2, -frameHeight / 2, frameWidth, frameHeight, sx, 0, frameWidth, frameHeight);
  }
  pop();

  if (level === 1) {
    push();
    translate(char2X + char2W / 2, char2Y + char2H / 2);
    if (playerX < char2X + char2W / 2) scale(-1, 1);
    image(spriteSheet2, -char2W / 2, -char2H / 2, char2W, char2H, sx2, 0, frameWidth2, frameHeight2);
    pop();

    push();
    translate(char3X + char3W / 2, char3Y + char3H / 2);
    if (playerX < char3X + char3W / 2) scale(-1, 1);
    image(spriteSheet3, -char3W / 2, -char3H / 2, char3W, char3H, sx3, 0, frameWidth3, frameHeight3);
    pop();
  }

  if (gameState === 'PLAY') {
    if (level === 1) {
      // 顯示對話框邏輯
      // 檢查與檔案2 (提問者) 的距離
      if (dist(playerX, playerY, char2X + char2W / 2, char2Y + char2H / 2) < 300) {
        drawSpeechBubble(char2X + char2W / 2, char2Y, "問題：\n" + questions[currentQ].q);
      }
      
      // 檢查與檔案3 (提示者) 的距離
      if (dist(playerX, playerY, char3X + char3W / 2, char3Y + char3H / 2) < 300) {
        if (keyIsDown(72)) { // 按下 H 鍵 (KeyCode 72)
          drawSpeechBubble(char3X + char3W / 2, char3Y, "提示：\n" + questions[currentQ].h);
        } else {
          drawSpeechBubble(char3X + char3W / 2, char3Y, "按 H 鍵顯示提示");
        }
      }
    } else {
      // 第二關：接近角色才顯示對話框
      // 重新計算角色位置 (需與 draw 中的位置一致)
      let guanX = width / 2 - 500;
      let guanY = height / 2 + 75 - frameHeight;
      let char6X = width / 2 + 400;
      let char6Y = height / 2 + 75 - frameHeight;

      // 檢查與提問者 (關公) 的距離
      if (dist(playerX, playerY, guanX + frameWidth / 2, guanY + frameHeight / 2) < 300) {
        drawSpeechBubble(guanX + frameWidth / 2, guanY, "問題：\n" + questions[currentQ].q);
      }

      // 檢查與提示者 (檔案6) 的距離
      if (dist(playerX, playerY, char6X + frameWidth / 2, char6Y + frameHeight / 2) < 300) {
        if (keyIsDown(72)) { // 按下 H 鍵 (KeyCode 72)
          drawSpeechBubble(char6X + frameWidth / 2, char6Y, "提示：\n" + questions[currentQ].h);
        } else {
          drawSpeechBubble(char6X + frameWidth / 2, char6Y, "按 H 鍵顯示提示");
        }
      }
    }
  }

  // 顯示特效 (粒子系統)
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].show();
    if (particles[i].alpha <= 0) {
      particles.splice(i, 1);
    }
  }

  // 顯示回答結果
  if (gameState === 'LOADING') {
    // 載入畫面
    push();
    fill(0, 150);
    rect(0, 0, width, height); // 半透明背景

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(40);
    text("Loading...", width / 2, height / 2 - 40);

    // 載入條背景
    rectMode(CENTER);
    noFill();
    stroke(255);
    strokeWeight(3);
    rect(width / 2, height / 2 + 20, 300, 30);

    // 載入進度
    noStroke();
    fill(100, 255, 100);
    let progressW = map(loadingProgress, 0, loadingDuration, 0, 300);
    rectMode(CORNER);
    rect(width / 2 - 150, height / 2 + 20 - 15, progressW, 30);
    pop();

    loadingProgress++;
    if (loadingProgress > loadingDuration) {
      gameState = 'START';
      startBtn.show();
    }
  } else if (gameState === 'PLAY' && feedback !== "") {
    push();
    textSize(32);
    textAlign(CENTER, CENTER);
    stroke(0);
    strokeWeight(4);
    if (feedback.includes("答對")) fill(0, 255, 0);
    else fill(255, 0, 0);
    text(feedback, width / 2, height / 2 - 200);
    pop();
  } else if (gameState === 'WIN') {
    // 持續施放煙火特效
    if (frameCount % 20 === 0) {
      let px = random(width * 0.2, width * 0.8);
      let py = random(height * 0.1, height * 0.5);
      for (let i = 0; i < 50; i++) {
        particles.push(new Particle(px, py));
      }
    }

    // 通關畫面
    push();
    fill(0, 150);
    rect(0, 0, width, height); // 半透明背景
    
    textAlign(CENTER, CENTER);
    
    // 標題動畫：彩虹變色 + 縮放跳動
    push();
    colorMode(HSB);
    fill((frameCount * 2) % 360, 80, 100);
    let scaleSize = 60 + sin(frameCount * 0.1) * 10;
    textSize(scaleSize);
    text("恭喜通關！", width / 2, height / 2 - 100);
    pop();
    
    textSize(40);
    fill(100, 255, 100);
    text("遊戲總得分: " + score, width / 2, height / 2);

    // 閃爍提示文字
    if (frameCount % 60 < 40) {
      textSize(30);
      fill(255, 255, 0);
      text("點擊畫面重新開始", width / 2, height / 2 + 80);
    }
    pop();
  } else if (gameState === 'START') {
    // 開始畫面
    push();
    fill(0, 100); // 稍微暗一點的背景
    rect(0, 0, width, height);

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(60);
    text("英文單字大冒險", width / 2, height / 2 - 50);
    
    textSize(24);
    text("準備好挑戰了嗎？", width / 2, height / 2 + 10);
    pop();
  }
}

function drawSpeechBubble(x, y, txt) {
  push();
  translate(x, y - 80); // 在角色上方顯示
  
  // 氣泡背景
  fill(255);
  stroke(0);
  strokeWeight(2);
  rectMode(CENTER);
  rect(0, 0, 300, 150, 10);
  
  // 文字
  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(20);
  text(txt, 0, 0);
  pop();
}

function checkAnswer(option) {
  let val = option;
  if (val === questions[currentQ].a) {
    score++;
    if (score >= winningScore) {
      if (level === 1) {
        // 如果是第一關，切換到第二關
        level = 2;
        // score = 0; // 不重置分數，累計總分
        winningScore += 3; // 第二關增加 3 題 (總共 8 題)
        questions = questionsLevel2; // 切換到第二關題庫
        feedback = "答對 5 題！進入第二關！";
        playerX = width / 2;
        playerY = height / 2;
        resetQuestionPool(); // 重置題庫
        pickNextQuestion();
        
        // 產生一些過場特效
        for (let i = 0; i < 100; i++) {
          particles.push(new Particle(width / 2, height / 2));
        }
        setTimeout(() => { feedback = ""; }, 2000);
      } else {
        // 如果是第二關 (或最後一關)，則遊戲結束
        gameState = 'WIN';
        winFrame = frameCount;
        feedback = "";
        btnA.hide(); btnB.hide(); btnC.hide(); restartBtn.hide();
        // 通關慶祝煙火
        for (let i = 0; i < 300; i++) {
          particles.push(new Particle(width / 2, height / 2));
        }
      }
    } else {
      feedback = "答對了！太棒了！(還差 " + (winningScore - score) + " 題)";
      // 產生特效粒子
      for (let i = 0; i < 100; i++) {
        particles.push(new Particle(width / 2, height / 2));
      }
      // 直接換下一題
      pickNextQuestion();
      // 2秒後清除提示文字
      setTimeout(() => {
        feedback = "";
      }, 2000);
    }
  } else {
    feedback = "答錯囉，再試試看！";
  }
}

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = random(-5, 5);
    this.vy = random(-10, -2);
    this.alpha = 255;
    this.color = color(random(255), random(255), random(255));
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.2; // 重力
    this.alpha -= 5;
  }
  show() {
    noStroke();
    fill(this.color.levels[0], this.color.levels[1], this.color.levels[2], this.alpha);
    ellipse(this.x, this.y, 10);
  }
}

function resetQuestionPool() {
  availableQuestions = [];
  for (let i = 0; i < questions.length; i++) {
    availableQuestions.push(i);
  }
}

function pickNextQuestion() {
  if (availableQuestions.length === 0) return;
  let r = floor(random(availableQuestions.length));
  currentQ = availableQuestions[r];
  availableQuestions.splice(r, 1);
}

function startGame() {
  startBtn.hide();
  resetGame();
}

function resetGame() {
  gameState = 'PLAY';
  level = 1; // 重置回第一關
  score = 0;
  winningScore = 5; // 重置回第一關通關分數
  questions = questionsLevel1; // 重置回第一關題庫
  playerX = width / 2;
  playerY = height / 2;
  vy = 0;
  playerDirection = 1;
  btnA.show();
  btnB.show();
  btnC.show();
  restartBtn.show();
  feedback = "";
  particles = [];
  resetQuestionPool();
  pickNextQuestion();
}

function mousePressed() {
  if (gameState === 'WIN' && frameCount > winFrame + 30) {
    resetGame();
  }
}
