// ゲージの数値（0〜400%）を管理する変数
let gaugePercent = 0;

// 覚醒関連
let isAwaken = false;   // 覚醒中かどうか
let awakenWins = 0;     // 覚醒中の勝利回数（3でリセット）

// シンクロ率の表示機能を実装
function updateGaugeDisplay() {
  $("#gauge_value").text(gaugePercent + "%");
}

// じゃんけんクリック
$(".block_card, .scissors_card, .paper_card").on("click", function() {
  // どの手かを一度だけ判定
  const isRock = $(this).hasClass("block_card"); //isRockはblockカードをクリックしたこと
  const isScissors = $(this).hasClass("scissors_card"); //isScissorsはscissors_cardをクリックしたこと
  const isPaper = $(this).hasClass("paper_card"); //isPaperはpaper_cardをクリックしたこと
 
 
 
 
  // ===== 覚醒中はここだけ通す（通常処理は完全スキップ）=====
  //まずは覚醒中かどうかを判定 → isAwaken がfalseかtrue か

  if (isAwaken) {        //isAwaken===true と同義
    // 相手は必ず負ける手を出す
    if (isRock) {
      $(".computer_box").html('<img src="./image/敵_チョキ.png" width="100%">'); // グーに負ける
    } else if (isScissors) {
      $(".computer_box").html('<img src="./image/敵_パー.png" width="100%">');   // チョキに負ける
    } else if (isPaper) {
      $(".computer_box").html('<img src="./image/敵_グー.png" width="100%">');   // パーに負ける
    }

    // 勝利固定
    $(".judge").html("Win").css("color","red");

    // 覚醒中は常に400%固定
    gaugePercent = 400;
    updateGaugeDisplay();

    // 覚醒勝利回数をカウントし、3回でリセット
    awakenWins++;
    console.log("覚醒中勝利カウント:", awakenWins, "/ 3");

    if (awakenWins >= 3) {
      // 覚醒中の勝利（処理）が3回実行されたら覚醒状態をリセット
      isAwaken = false;
      awakenWins = 0;
      gaugePercent = 0;
      $("#awaken_text").html("ーーー").css("color","#FF0000")
      updateGaugeDisplay();
      console.log("覚醒終了。ゲージリセット");
    }
    return; // ← 通常処理を絶対に通さない
  }






  // ===== ここから通常処理（覚醒していない時のみ）=====

  // 相手の手：乱数
  var random = Math.floor(Math.random() * 3);
  console.log(random, "ランダムな数字");

  if (random === 0) {
    console.log("グー");
    $(".computer_box").html('<img src="./image/敵_グー.png" width="100%">');
  } else if (random === 1) {
    console.log("チョキ");
    $(".computer_box").html('<img src="./image/敵_チョキ.png" width="100%">');
  } else {
    console.log("パー");
    $(".computer_box").html('<img src="./image/敵_パー.png" width="100%">');
  }

  // 勝敗判定（通常）
  if (isRock) {
    if (random === 0) {
      $(".judge").html("Draw").css("color","gray");
    } else if (random === 1) {
      $(".judge").html("Win").css("color","red");
      gaugePercent = Math.min(gaugePercent + 100, 400);
    } else {
      $(".judge").html("Lose").css("color","blue");
      gaugePercent = Math.max(gaugePercent - 50, 0);
    }
  } else if (isScissors) {
    if (random === 0) {
      $(".judge").html("Lose").css("color","blue");
      gaugePercent = Math.max(gaugePercent - 50, 0);
    } else if (random === 1) {
      $(".judge").html("Draw").css("color","gray");
    } else {
      $(".judge").html("Win").css("color","red");
      gaugePercent = Math.min(gaugePercent + 100, 400);
    }
  } else if (isPaper) {
    if (random === 0) {
      $(".judge").html("Win").css("color","red");
      gaugePercent = Math.min(gaugePercent + 100, 400);
    } else if (random === 1) {
      $(".judge").html("Lose").css("color","blue");
      gaugePercent = Math.max(gaugePercent - 50, 0);
    } else {
      $(".judge").html("Draw").css("color","gray");
    }
  }

  // ゲージ表示更新（通常時）
  updateGaugeDisplay();

  // ここで覚醒突入判定（このクリックでは勝敗は通常通り、次のクリックから覚醒効果）
  if (gaugePercent >= 400) {
    gaugePercent = 400;   // 念のため固定
    isAwaken = true;      // 覚醒開始
    awakenWins = 0;       // カウントを初期化（ここから3勝でリセット）
    $("#awaken_text").html("覚醒中(無敵)").css("color","#FF0000")
    updateGaugeDisplay();

// 背景（モーダル）を作成 ←【追加】
    const modal = document.createElement("div");
    modal.style.position = "fixed";
    modal.style.top = 0;
    modal.style.left = 0;
    modal.style.width = "100%";
    modal.style.height = "100%";
    modal.style.backgroundColor = "rgba(0,0,0,0.6)";
    modal.style.display = "flex";
    modal.style.justifyContent = "center";
    modal.style.alignItems = "center";
    modal.style.zIndex = "9998";
 
    // 画像をポップアップ風に表示
    const img = document.createElement("img");
    img.src = "./image/awaken_img_01.jpeg";
    img.style.position = "fixed";
    // 以下を消すことで、位置指定をモーダルと重複させない
    // img.style.top = "50%";
    // img.style.left = "50%";
    // img.style.transform = "translate(-50%, -50%)";
    img.style.width = "1000px";
    img.style.animation = "fadeZoomIn 0.8s ease";
    img.style.zIndex = "9999";
    
    // デバッグ用: 画像読み込み時のイベント
    img.onload = function() {
        console.log("画像読み込み成功");
    };
    img.onerror = function() {
        console.log("画像読み込み失敗: " + img.src);
    };

    modal.appendChild(img);
    document.body.appendChild(modal);

    setTimeout(() => {
        modal.remove();
    }, 3000);

    console.log("覚醒発動準備（次ターンから強制勝利）");
  }
});
