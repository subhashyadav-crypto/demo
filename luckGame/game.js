const userName = localStorage.getItem("userName") || "Player";
document.getElementById("welcomePerson").textContent = `Welcome ${userName}`;

const tableContain = document.querySelector(".tableContain");
const display = document.querySelector(".displayArea");
const clickBtn = document.querySelector(".btn");
const rstBtn = document.querySelector(".btn-rst");
const luckShow = document.querySelector(".para");
const left = document.querySelector("#btnLeft");

const maxClick = 15;

const expectedValue = 1.75;

function getRandomItem() {
  const r = Math.random();
  if (r < 0.05) return "Very Rare";
  if (r < 0.2) return "Rare";
  if (r < 0.5) return "Common";
  return "Very Common";
}

let clickCnt = 0;

let veryRareCnt = 0;
let rareCnt = 0;
let commonCnt = 0;
let veryCommonCnt = 0;

left.textContent = `You have ${maxClick} clicks remaining`;
display.textContent = "Start clicking to test your luck";

clickBtn.addEventListener("click", function () {
  if (clickCnt >= maxClick) return;

  clickCnt++;

  const item = getRandomItem();
  display.textContent = `You got ${item}`;
  left.textContent = `You have ${maxClick - clickCnt} clicks remaining`;

  if (item === "Very Rare") veryRareCnt++;
  if (item === "Rare") rareCnt++;
  if (item === "Common") commonCnt++;
  if (item === "Very Common") veryCommonCnt++;

  if (clickCnt === maxClick) {
    clickBtn.disabled = true;
    display.textContent = "Game Over";

    const score =
      veryRareCnt * 4 + rareCnt * 3 + commonCnt * 2 + veryCommonCnt * 1;

    let luckPercent = Math.round((score / (expectedValue * maxClick)) * 100);

    luckPercent = Math.min(luckPercent, 100);

    luckShow.textContent = `Your luck is ${luckPercent}%`;

    tableContain.innerHTML = `ye
      <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Count</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Very Rare</td><td>${veryRareCnt}</td></tr>
          <tr><td>Rare</td><td>${rareCnt}</td></tr>
          <tr><td>Common</td><td>${commonCnt}</td></tr>
          <tr><td>Very Common</td><td>${veryCommonCnt}</td></tr>
        </tbody>
      </table>
    `;
  }
});

rstBtn.addEventListener("click", function () {
  clickCnt = 0;

  veryRareCnt = 0;
  rareCnt = 0;
  commonCnt = 0;
  veryCommonCnt = 0;

  clickBtn.disabled = false;

  display.textContent = "Game restarted";
  left.textContent = `You have ${maxClick} clicks remaining`;
  luckShow.textContent = "";
  tableContain.innerHTML = "";
});
