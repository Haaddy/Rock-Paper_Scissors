export function calculateWinner(playerIndex, computerIndex, n) {
  if (playerIndex === computerIndex) return 0
  const distance = (computerIndex - playerIndex + n) % n
  return distance <= (n - 1) / 2 ? 1 : -1
}