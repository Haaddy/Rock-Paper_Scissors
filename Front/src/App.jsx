import { useEffect, useState } from "react"
import Header from "./components/Header"
import ItemsList from "./components/ItemsList"
import ControlMenu from "./components/ControlMenu"
import SettingsModal from "./components/SettingsModal"
import generateName from "./utils/generateName"
import { getComputerMove } from "./Logic/getComputerMove"
import { calculateWinner } from "./Logic/calculateWinner"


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

  const startRound = (items) =>{
      if(items.length === 0) return

      const computerIndex = getComputerMove(items)

      setComputerMoveIndex(computerIndex)
      setRoundResult(null)
      setSelectedMove(null)
  }

  const makeMove = () =>{
    if (computerMoveIndex === null || selectedMove === null) return
    
    const winner = calculateWinner(selectedMove, computerMoveIndex, items.length)
    setRoundResult({
      playerMove: items[selectedMove].name,
      computerMove: items[computerMoveIndex].name,
      winner: winner,
    })
    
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
            <ControlMenu
              selectedMove={selectedMove}
              makeMove = {makeMove}/>
          </section>
        </div>
        {roundResult && (
           <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
              onClick={() => {setRoundResult(null)
                startRound(items)
              }}
            >
              <div
                className="px-10 py-8 text-center shadow-2xl"
                onClick={(event) => event.stopPropagation()}
              >
                <p className="text-6xl font-black">
                  {roundResult.winner === 1
                    ? "You win!"
                    : roundResult.winner === -1
                      ? "You lose"
                      : "Draw"}
                </p>
                <p className="pt-3 text-2xl">{roundResult.playerMove} vs {roundResult.computerMove}</p>
              </div>
            </div>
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
