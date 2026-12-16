export default function ItemsList(props) {
    const {items, selectedMove, setSelectedMove} = props

    return(
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {items.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedMove(index)}
                aria-pressed={selectedMove === index}
                className={`group rounded-2xl border p-6 text-left transition duration-200 hover:-translate-y-1 hover:border-cyan-400 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${selectedMove === index ? 'border-cyan-400 bg-cyan-400/10 shadow-lg shadow-cyan-950/40' : 'border-slate-700 bg-slate-950/70'}`}
              >
                <span className="block text-lg font-bold text-ce">{item.name}</span> 
              </button>
            ))}
      </div>
    )
}
