import { useState } from "react"

export default function MoveItem(props) {
  const { item, index, onRemove, onRename,onReorder}= props

  const [isEditing, setIsEditing] = useState(false)
  const [draftName, setDraftName] = useState(item.name)

  function saveName() {
    onRename(item.id, draftName)
    setIsEditing(false)
  }

  function handleDragStart(event) {
    event.dataTransfer.setData("text/plain", String(index))
    event.currentTarget.classList.add("opacity-40")
  }

  function handleDragEnd(event) {
    event.currentTarget.classList.remove("opacity-40")
  }

  function handleDragOver(event) {
    event.preventDefault()
  }

  function handleDrop(event) {
    const fromIndex = Number(event.dataTransfer.getData("text/plain"))
    onReorder(fromIndex, index)
  }

  function handleKeyDown(event) {
  if (event.key === "Enter") {
    saveName()
  }

  if (event.key === "Escape") {
    setIsEditing(false)
  }
}

  return (
    <div className="flex items-center gap-2 cursor-grab rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 transition hover:border-cyan-400 hover:bg-slate-800 active:cursor-grabbing active:scale-[0.98]"
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragOver={handleDragOver}
      onDrop={handleDrop}>
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800 text-xs font-bold text-slate-400">
        {index + 1}
      </span>
      {isEditing ? (
        <input
          autoFocus
          value={draftName}
          onChange={(event) => setDraftName(event.target.value)}
          onKeyDown={handleKeyDown}
          className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-cyan-400"
        />
      ) : (
        <span className="flex-1 font-medium">{item.name}</span>
      )}

      {isEditing ? (
        <button type="button" onClick={saveName}>Save</button>
      ) : (
        <button
          type="button"
          onClick={() => {
            setDraftName(item.name)
            setIsEditing(true)
          }}
          aria-label={`Edit ${item.name}`}
        >
          edit
        </button>
      )}
      <button
        type="button"
        
        onClick={() => onRemove(item.id)}
        aria-label={`Remove ${item.name}`}
        className="ml-auto rounded-lg p-2 text-slate-400 transition hover:bg-red-400/10 hover:text-red-400 focus:outline-none focus:ring-2 focus:ring-red-400"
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
          <path strokeLinecap="round" d="M5 12h14" />
        </svg>
      </button>
    </div>
  )
}
