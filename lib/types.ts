export type BingoTile = {
  id: string
  label: string
  completed: boolean
  isFree?: boolean
  row: number
  col: number
}

export type BoardThemeId = "general" | "beach" | "city" | "roadtrip" | "family" | "adventure"

export type BoardTheme = {
  id: BoardThemeId
  label: string
  description: string
}

export type BingoBoard = {
  id: string
  name: string
  themeId: BoardThemeId
  tiles: BingoTile[]
  createdAt: number
}
  