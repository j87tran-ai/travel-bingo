import { BingoBoard as BoardType } from "../lib/types"
import BingoTile from "./BingoTile"

type Props = {
  board: BoardType
  onTileClick: (id: string) => void
}

export default function BingoBoard({ board, onTileClick }: Props) {
  return (
    <div className="grid grid-cols-5 grid-rows-5 gap-2.5 aspect-square w-full max-w-sm mx-auto">
      {board.tiles.map((tile) => (
        <BingoTile
          key={tile.id}
          tile={tile}
          onClick={() => onTileClick(tile.id)}
        />
      ))}
    </div>
  )
}