export type BingoTile = {
    id: string
    label: string
    completed: boolean
    isFree?: boolean
    row: number
    col: number
  }
  
  export type BingoBoard = {
    id: string
    tiles: BingoTile[]
    createdAt: number
  }
  