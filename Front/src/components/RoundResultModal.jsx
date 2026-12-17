export default function RoundResultModal({ roundResult, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
      onClick={onClose}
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
        <p className="pt-3 text-2xl">
          {roundResult.playerMove} vs {roundResult.computerMove}
        </p>
        <p className="mt-5 text-sm font-semibold text-emerald-400">
          {roundResult.hmacVerified ? "HMAC verification passed" : "HMAC verification failed"}
        </p>
        <div className="mt-3 max-w-xl break-all rounded-xl border border-slate-700 bg-slate-900/80 p-4 text-left text-xs text-slate-300">
          <p>Computer move index: {roundResult.computerIndex}</p>
          <p className="mt-2">Message: {roundResult.message}</p>
          <p className="mt-2">Nonce: {roundResult.nonce}</p>
          <p className="mt-2">HMAC: {roundResult.hmac}</p>
          <p className="mt-2">Secret key: {roundResult.secretKey}</p>
        </div>
      </div>
    </div>
  )
}
