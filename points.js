// EPL fantasy points calculation logic
function calculatePoints({ goals, assists, yellow_cards, red_cards, position }) {
  let pts = 0;
  // Outfield scoring (no GK)
  if (position === "fwd") {
    pts += goals * 4;
    pts += assists * 3;
  } else if (position === "mid") {
    pts += goals * 5;
    pts += assists * 3;
  } else if (position === "def") {
    pts += goals * 6;
    pts += assists * 3;
  }
  pts -= yellow_cards;
  pts -= red_cards * 3;
  return pts;
}
module.exports = { calculatePoints };