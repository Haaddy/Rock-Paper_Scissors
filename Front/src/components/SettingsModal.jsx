import { useState } from "react"
import MoveItem from "./MoveItem"

export default function SettingsModal(props) {
  const { onClose,
    onAddItem,
    onRemoveItem,
    items,
    onRenameItem,
    onReorderItems 
  } = props

  
  
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && items.length % 2 != 0) {
          onClose()
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        className="my-auto w-full max-w-2xl rounded-3xl border border-slate-700 bg-slate-900 p-6 text-white shadow-2xl shadow-black/50 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Game setup
            </p>
            <h2 id="settings-title" className="mt-2 text-2xl font-black">
              Settings
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Configure the moves for your game.
            </p>
            {items.length % 2 === 0 && 
              <p className="mt-2 text-sm text-red-400">
                You need not even count of moves
              </p>
            }
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled ={items.length % 2 === 0}
            aria-label="Close settings"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-bold">Moves</h3>
              <p className="mt-1 text-sm text-slate-400">
                Add an odd number of moves, starting from 3.
              </p>
            </div>
            <span className={`shrink-0 rounded-full bg-cyan-400/10 px-3 py-1 text-sm font-bold ${items.length % 2 !== 0 ? 'text-cyan-300' : 'text-red-400'}` }>
              {items.length} moves
            </span>
          </div>

          <div className="mt-5 space-y-3">
            {items.map((item, index) => (
              <MoveItem
                key={item.id}
                index={index}
                onRemove={onRemoveItem}
                item={item}
                onRename = {onRenameItem}
                onReorder={onReorderItems}
                itemsCount={items.length}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={onAddItem}
            className="mt-4 w-full rounded-xl border border-dashed border-slate-700 px-4 py-3 text-sm font-semibold text-slate-500 disabled:cursor-not-allowed hover:cursor-pointer hover:border-cyan-500 hover:text-cyan-500 transition"
          >
            + Add move
          </button>
        </div>

        <div className="mt-8 flex justify-end">
          <button
            disabled={items.length %2 ===0}
            type="button"
            onClick={onClose}
            className="rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-200 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
          >
            Done
          </button>
        </div>
      </section>
    </div>
  )
}
