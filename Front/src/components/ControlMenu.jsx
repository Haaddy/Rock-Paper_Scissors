export default function ControlMenu(props){
    const {
        selectedMove,
        makeMove,
        score,
    }=props

    return(
        <div className="mt-8 flex flex-col items-center justify-between gap-5 border-t border-slate-800 pt-6 sm:flex-row">
              <p className="text-sm text-slate-400">
                Score <span className="ml-2 font-bold text-white">{score.player} : {score.computer}</span>
              </p>
              <button
                onClick={makeMove}
                type="button"
                disabled={selectedMove === null}
                className="w-full rounded-xl bg-cyan-400 px-8 py-3.5 text-base font-extrabold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-200 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400 disabled:shadow-none sm:w-auto">
                Make move
              </button>
        </div>
    )
}
