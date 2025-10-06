// 任務描述
// 主線任務：BMI Kata
// 請依照影片內容與 excel BMI 規則、流程圖，依照以下三階段來練習此題目。

// 第一階段：請寫 printBmi 函式，並印出對應狀態

// 1. 計算bmi
// 2. 判斷bmi 落在哪個區間
// 3. 輸出錯誤訊息
// 4. 建立函數

let bmiStateData = {
  overThin: {
    state: "過輕",
    color: "藍色",
  },
  normal: {
    state: "正常",
    color: "紅色",
  },
  overWeight: {
    state: "過重",
    color: "澄色",
  },
  mildObisity: {
    state: "輕度肥胖",
    color: "黃色",
  },
  moderateObisity: {
    state: "中度肥胖",
    color: "黑色",
  },
  severeObisity: {
    state: "重度肥胖",
    color: "綠色",
  },
};

// console.log(bmiStateData.normal.state); // test valid

function showBmistate(bmiResult) {
  console.log(
    `您的體重${bmiStateData[bmiResult].state}，健康指數為${bmiStateData[bmiResult].color}`
  );
  return `您的體重${bmiStateData.bmiResult.state}，健康指數為${bmiStateData.bmiResult.color}`;
}

showBmistate(overThin); //test

function printBmi(height, weight) {
  let bmi = weight / (height / 100) ** 2;

  if (bmi < 18.5) {
    console.log(showBmistate("overThin"));
  } else if (bmi < 24) {
    console.log(showBmistate(normal));
  } else if (bmi < 27) {
    console.log(showBmistate(overWeight));
  } else if (bmi < 30) {
    console.log(showBmistate(mildObisity));
  } else if (bmi < 35) {
    console.log(showBmistate(moderateObisity));
  } else if (bmi >= 35) {
    console.log(showBmistate(severeObisity));
  } else {
    console.log("您的數值輸入錯誤，請重新輸入");
  }
}

// printBmi(178, 20) >> 印出 console.log 文字為「您的體重過輕」
// printBmi(178, 70) >> 印出 console.log 文字為「您的體重正常」
// printBmi(178, 85)>> 印出 console.log 文字為「您的體重過重」
// printBmi(178, 90)>> 印出 console.log 文字為「您的體重輕度肥胖」
// printBmi(178, 110)>> 印出 console.log 文字為「您的體重中度肥胖」
// printBmi(178, 130)>> 印出 console.log 文字為「您的體重重度肥胖」
// printBmi("身高","體重")>> 印出 console.log 文字為「您的數值輸入錯誤，請重新輸入」

// 第二階段：請程式碼裡加入此變數，並嘗試運用此變數裡的資訊。

// printBmi(178, 20) >> 印出 console.log 文字為「您的體重過輕，健康指數為藍色」
// printBmi(178, 70) >> 印出 console.log 文字為「您的體重正常，健康指數為紅色」
// printBmi(178, 85)>> 印出 console.log 文字為「您的體重過重，健康指數為澄色」
// printBmi(178, 90)>> 印出 console.log 文字為「您的體重輕度肥胖，健康指數為黃色」
// printBmi(178, 110)>> 印出 console.log 文字為「您的體重中度肥胖，健康指數為黑色」
// printBmi(178, 130)>> 印出 console.log 文字為「您的體重重度肥胖，健康指數為綠色」
// printBmi("身高","體重")>> 印出 console.log 文字為「您的數值輸入錯誤，請重新輸入」

printBmi(178, 20);
printBmi(178, 70);
printBmi(178, 85);
printBmi(178, 90);
printBmi(178, 110);
printBmi(178, 130);
printBmi("wr3", 63);

// 第三階段：儲存每筆計算資料，多一個變數為 bmiHistoryData，並賦予空陣列來儲存計算物件資料，若數值輸入錯誤，則不儲存。

// printBmi(178, 20) >> 印出 console.log 文字為「您的體重過輕，健康指數為藍色」
// printBmi(178, 70) >> 印出 console.log 文字為「您的體重正常，健康指數為紅色」
// printBmi(178, 85)>> 印出 console.log 文字為「您的體重過重，健康指數為澄色」
// showHistoryData() >> 印出 console.log 文字為「您總共計算 3 次 BMI 紀錄，最後一次 BMI 指數為 26.83，體重過重！健康指數為澄色！」
