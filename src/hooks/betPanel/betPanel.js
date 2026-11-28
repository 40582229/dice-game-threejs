import { bettingPairs, chanceOf } from "../../constants";
import { showPopUpMessage } from "../../common/popUpMessage";
import { useUpdateBalance } from "../balance";

export const useBetPanel = ({
  rollDice,
  gameState,
  diceBody,
  diceBody2
}) => {
  const betAmountInput = document.getElementById("betAmount");
  const faceContainers = document.querySelectorAll(".faceContainer");

  faceContainers.forEach((container) => {
    const btn = container.querySelector(".faceBtn");

    // Labels come from the same table the payout uses, so they can't disagree
    const sums = container.dataset.sums.split(",").map(Number);
    const pair = bettingPairs.find(
      (p) => p.sums.length === sums.length && p.sums.every((s) => sums.includes(s)),
    );
    if (pair) {
      container.querySelector(".multiplierLabel").textContent =
        "x" + pair.multiplier.toFixed(2);
      container.querySelector(".oddsLabel").textContent =
        (chanceOf(pair) * 100).toFixed(1) + "% chance";
    }

    btn.onclick = () => {
      if (gameState.betPlaced || gameState.diceRolling) {
        showPopUpMessage("Dice are rolling! Wait for results.");
        return;
      }
      const { balanceElement, currentBalance } = useUpdateBalance();
      const amount = Number(betAmountInput.value);

      // Never trust the input: the stake box can be edited in devtools
      if (!Number.isInteger(amount) || amount < 1) {
        showPopUpMessage("Stake must be a whole number of at least 1.");
        return;
      }

      if (amount > currentBalance) {
        showPopUpMessage("Insufficient balance!");
        return;
      }

      gameState.selectedFace = container.dataset.sums.split(",").map(Number);
      gameState.betPlaced = true;
      gameState.betAmount = amount;

      const newBalance = currentBalance - amount;
      balanceElement.textContent = "Balance: " + newBalance.toFixed(2);

      gameState.diceRolling = true;
      gameState.resultsChecked = false;
      gameState.settleTime = 0;

      rollDice(diceBody);
      rollDice(diceBody2);
    };
  });
};
