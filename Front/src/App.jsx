import { useEffect, useState } from "react"
import Header from "./components/Header"
import ItemsList from "./components/ItemsList"
import ControlMenu from "./components/ControlMenu"
import SettingsModal from "./components/SettingsModal"
import RoundResultModal from "./components/RoundResultModal"
import generateName from "./utils/generateName"
import { getComputerMove } from "./Logic/getComputerMove"
import { calculateWinner } from "./Logic/calculateWinner"
import { createHmac, verifyHmac } from "./Logic/hmac"


function App() {

  const [items, setItems] = useState([
    { id: crypto.randomUUID(), name: 'Rock' },
    { id: crypto.randomUUID(), name: 'Scissors' },
    { id: crypto.randomUUID(), name: 'Paper' },
  ])
  const [selectedMove, setSelectedMove] = useState(null)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [roundResult, setRoundResult] = useState(null)
  const [computerMoveIndex, setComputerMoveIndex] = useState(null)
  const [score, setScore] = useState({ player: 0, computer: 0 })
  const [roundCommitment, setRoundCommitment] = useState(null)

  const addItem = ()=>{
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
      if (items.length <= 3) return
      setItems((currentItems) => currentItems.filter((item) => item.id !== itemIdToRemove))
  }

  const renameItem = (itemId, newName) => {
    const name = newName.trim()
    if (!name) return
    setItems((currentItems) =>
      currentItems.map((item) => (item.id === itemId ? { ...item, name } : item))
    )
  }
  
  const reorderItems = (fromIndex, toIndex) => {
    setItems((currentItems) => {
      const temp = [...currentItems]
      const [movedItem] = temp.splice(fromIndex, 1)
      temp.splice(toIndex, 0, movedItem)
      return temp
    })
  }

  const startRound = async (items) =>{
      if(items.length === 0) return

      const computerIndex = getComputerMove(items)
      const secretKey = crypto.randomUUID()
      const nonce = crypto.randomUUID()
      const message = `${computerIndex}|${nonce}`
      const hmac = await createHmac(message, secretKey)
      setComputerMoveIndex(computerIndex)
      setRoundCommitment({ computerIndex, secretKey, nonce, message, hmac })
      setRoundResult(null)
      setSelectedMove(null)
  }

  const makeMove = async () =>{
    if (computerMoveIndex === null ||selectedMove === null ||!roundCommitment) {
      return
    }

    const { computerIndex, nonce, hmac } = roundCommitment
    const revealedMessage = `${computerIndex}|${nonce}`
    const isValid = await verifyHmac(revealedMessage,roundCommitment.secretKey,hmac)

    if (!isValid) {
      console.error("HMAC verification failed")
      return
    }

    const winner = calculateWinner(selectedMove,computerIndex,items.length)
    setRoundResult({
      playerMove: items[selectedMove].name,
      computerMove: items[computerIndex].name,
      winner,
      hmacVerified: true,
      computerIndex,
      nonce,
      hmac,
      secretKey: roundCommitment.secretKey,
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
    
    // console.log({ playerMove: items[selectedMove]?.name, pcMove: items[pcMove]?.name, winner })
  }

  useEffect(()=>{
    startRound(items)
  }, [items])

  

  return (
    <>
      <main className="min-h-screen bg-slate-950 px-5 py-8 text-white sm:px-8">
        <div className="relative mx-auto flex w-full max-w-4xl flex-col gap-35 ">
          <Header onOpenSettings={() => setIsSettingsOpen(true)} />

          <section className="rounded-3xl p-6 shadow-2xl shadow-cyan-950/20 sm:p-9">
            <div className="mb-8 text-center">
              <p className="text-sm font-medium text-slate-400">Choose your move</p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Make your choice</h2>
            </div>
            <ItemsList
              items={items}
              selectedMove = {selectedMove}
              setSelectedMove = {setSelectedMove}
            />
            {roundCommitment && (
              <p className="mt-4 break-all text-center text-xs text-slate-500">
                Computer move commitment: {roundCommitment.hmac}
              </p>
            )}
            <ControlMenu
              selectedMove={selectedMove}
              makeMove={makeMove}
              score={score}
            />
          </section>
        </div>
        {roundResult && (
          <RoundResultModal
            roundResult={roundResult}
            onClose={() => {
              setRoundResult(null)
              startRound(items)
            }}
          />
        )}
      </main>

      

      {isSettingsOpen && (
        <SettingsModal 
          items={items}
          onRenameItem={renameItem}
          onRemoveItem={removeItem}
          onAddItem={addItem}
          onClose={() => setIsSettingsOpen(false)}
          onReorderItems={reorderItems}
        />
      )}
    </>
  )
}

export default App
