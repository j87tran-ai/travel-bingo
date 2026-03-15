import { BingoBoard as BoardType } from "../lib/types"
import BingoTile from "./BingoTile"

type Props = {
  board: BoardType
  onTileClick: (id: string) => void
}

export default function BingoBoard({ board, onTileClick }: Props) {
  return (
    <div className="grid grid-cols-5 gap-2 max-w-md mx-auto">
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