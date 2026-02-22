let clickerButton = document.getElementById("clicker-button");
let scoreDisplay = document.getElementById("score");
let clickDisplay = document.getElementById("clicks");
let upgrade1Display = document.getElementById("upgrade1");
let upgrade2Display = document.getElementById("upgrade2");
let score = 0;
let clicks = 0;
let upgradeMultiplier = 1;
let upgrade1price = 10;
let upgrade2price = 10;

function updateScore() {
  score = score + 1 * upgradeMultiplier;
  clicks = clicks + 1 * upgradeMultiplier;
  clickDisplay.textContent = `Clicks: ${clicks}`;
  scoreDisplay.textContent = `Score: ${score}`;
}

function buyUpgrade1() {
  if (score >= upgrade1price) {
    upgradeMultiplier += 1;
    score -= upgrade1price;
    scoreDisplay.textContent = `Score: ${score}`;
    upgrade1price *= 2;
    upgrade1Display.textContent = `Buy Click Power Upgrade (Cost: ${upgrade1price} points)`;
  }
}
function buyUpgrade2() {
  if (score >= upgrade2price) {
    score -= upgrade2price;
    scoreDisplay.textContent = `Score: ${score}`;
    upgrade2price *= 2;
    upgrade2Display.textContent = `Buy Autoclicker Upgrade (Cost: ${upgrade2price} points)`;
    setInterval(updateScore, 1000);
  }
}
