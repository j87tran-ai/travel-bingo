import { BingoTile as TileType } from "../lib/types"

type Props = {
  tile: TileType
  onClick: () => void
}

export default function BingoTile({ tile, onClick }: Props) {
  const base =
    "relative w-full h-full min-w-0 min-h-0 rounded-xl p-1.5 text-[10px] leading-tight flex items-center justify-center text-center font-medium border-2 break-words select-none transform-gpu transition-all duration-200 ease-out"

  const completedStyle = tile.completed
    ? "bg-gradient-to-br from-emerald-500 to-teal-600 dark:from-emerald-600 dark:to-teal-700 text-white border-emerald-400/50 shadow-md scale-[1.01]"
    : "bg-white dark:bg-stone-800/90 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-600 hover:border-emerald-300 dark:hover:border-emerald-600 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30 hover:shadow-sm hover:-translate-y-[1px]"

  const freeStyle = tile.isFree
    ? "border-emerald-400 dark:border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-100 cursor-default"
    : "cursor-pointer active:scale-95"

  return (
    <button
      onClick={onClick}
      className={`${base} ${completedStyle} ${freeStyle}`}
      disabled={tile.isFree}
      aria-pressed={tile.completed}
    >
      {!tile.isFree && (
        <span
          className={`pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-200 ${tile.completed
              ? "opacity-0"
              : "opacity-0 hover:opacity-100 bg-white/10 dark:bg-white/5"
            }`}
        />
      )}

      <span
        className={`transition-all duration-200 ${tile.completed ? "scale-100" : "scale-100"
          }`}
      >
        {tile.label}
      </span>
    </button>
  )
}
