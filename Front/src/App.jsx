import { useState } from "react"
import Header from "./components/Header"
import ItemsList from "./components/ItemsList"
import ControlMenu from "./components/ControlMenu"
import SettingsModal from "./components/SettingsModal"
import RoundResultModal from "./components/RoundResultModal"
import useGame from "./hooks/useGame"


function App() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const {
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
  } = useGame()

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
            onClose={closeRoundResult}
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
