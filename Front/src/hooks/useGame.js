import { useCallback, useEffect, useState } from "react"
import { calculateWinner } from "../Logic/calculateWinner"
import { getComputerMove } from "../Logic/getComputerMove"
import { createHmac, verifyHmac } from "../Logic/hmac"
import generateName from "../utils/generateName"

export default function useGame() {
  const [items, setItems] = useState([
    { id: crypto.randomUUID(), name: "Rock" },
    { id: crypto.randomUUID(), name: "Scissors" },
    { id: crypto.randomUUID(), name: "Paper" },
  ])
  const [selectedMove, setSelectedMove] = useState(null)
  const [roundResult, setRoundResult] = useState(null)
  const [computerMoveIndex, setComputerMoveIndex] = useState(null)
  const [score, setScore] = useState({ player: 0, computer: 0 })
  const [roundCommitment, setRoundCommitment] = useState(null)

  const addItem = () => {
    setItems((currentItems) => {
      const baseName = generateName()
      let name = baseName
      let suffix = 1

      while (currentItems.some((item) => item.name === name)) {
        name = `${baseName} ${suffix}`
        suffix += 1
      }

      return [...currentItems, { id: crypto.randomUUID(), name }]
    })
  }

  const removeItem = (itemIdToRemove) => {
    setItems((currentItems) => {
      if (currentItems.length <= 3) return currentItems
      return currentItems.filter((item) => item.id !== itemIdToRemove)
    })
  }

  const renameItem = (itemId, newName) => {
    const name = newName.trim()
    if (!name) return

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === itemId ? { ...item, name } : item
      )
    )
  }

  const reorderItems = (fromIndex, toIndex) => {
    setItems((currentItems) => {
      const nextItems = [...currentItems]
      const [movedItem] = nextItems.splice(fromIndex, 1)
      nextItems.splice(toIndex, 0, movedItem)
      return nextItems
    })
  }

  const startRound = useCallback(async (moves) => {
    if (moves.length === 0) return

    const computerIndex = getComputerMove(moves)
    const secretKey = crypto.randomUUID()
    const nonce = crypto.randomUUID()
    const message = `${computerIndex}|${nonce}`
    const hmac = await createHmac(message, secretKey)

    setComputerMoveIndex(computerIndex)
    setRoundCommitment({ computerIndex, secretKey, nonce, message, hmac })
    setRoundResult(null)
    setSelectedMove(null)
  }, [])

  const makeMove = async () => {
    if (
      computerMoveIndex === null ||
      selectedMove === null ||
      !roundCommitment
    ) {
      return
    }

    const { computerIndex, nonce, hmac, secretKey } = roundCommitment
    const revealedMessage = `${computerIndex}|${nonce}`
    const isValid = await verifyHmac(revealedMessage, secretKey, hmac)

    if (!isValid) {
      console.error("HMAC verification failed")
      return
    }

    const winner = calculateWinner(selectedMove, computerIndex, items.length)
    setRoundResult({
      playerMove: items[selectedMove].name,
      computerMove: items[computerIndex].name,
      winner,
      hmacVerified: true,
      computerIndex,
      nonce,
      hmac,
      secretKey,
      message: revealedMessage,
    })

    if (winner === 1) {
      setScore((currentScore) => ({
        ...currentScore,
        player: currentScore.player + 1,
      }))
    } else if (winner === -1) {
      setScore((currentScore) => ({
        ...currentScore,
        computer: currentScore.computer + 1,
      }))
    }
  }

  useEffect(() => {
    startRound(items)
  }, [items, startRound])

  const closeRoundResult = () => {
    startRound(items)
  }

  return {
    items,
    selectedMove,
    setSelectedMove,
    roundResult,
    roundCommitment,
    score,
    addItem,
    removeItem,
    renameItem,
    reorderItems,
    makeMove,
    closeRoundResult,
  }
}
