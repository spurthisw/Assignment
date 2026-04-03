export function calculateRewardPoints(amount) {
  let points = 0;

  if (amount > 100) {
    points += (amount - 100) * 2;
    amount = 100;
  }
  if (amount > 50) {
    points += (amount - 50) * 1;
  }

  return Math.floor(points);
}

export function calculateMonthlyRewards(transactions) {
  return transactions.reduce((acc, curr) => {
    const month = new Date(curr.date).getMonth();
    const reward = calculateRewardPoints(curr.amount);

    acc[month] = (acc[month] || 0) + reward;
    return acc;
  }, {});
}