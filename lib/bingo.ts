import { BingoBoard, BingoTile, BoardThemeId } from "./types"
import { getChallengesForTheme } from "./challenges"

function shuffleArray<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5)
}

const DEFAULT_BOARD_NAME = "My Bingo"
const DEFAULT_THEME_ID: BoardThemeId = "general"

export function generateBoard(
  themeId: BoardThemeId = DEFAULT_THEME_ID,
  name: string = DEFAULT_BOARD_NAME
): BingoBoard {
  const challenges = getChallengesForTheme(themeId)
  const shuffled = shuffleArray(challenges)

  const tiles: BingoTile[] = []

  let challengeIndex = 0

  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      if (row === 2 && col === 2) {
        tiles.push({
          id: "free",
          label: "FREE",
          completed: true,
          isFree: true,
          row,
          col,
        })
      } else {
        tiles.push({
          id: `${row}-${col}`,
          label: shuffled[challengeIndex],
          completed: false,
          row,
          col,
        })

        challengeIndex++
      }
    }
  }

  return {
    id: crypto.randomUUID(),
    name,
    themeId,
    tiles,
    createdAt: Date.now(),
  }
}

export { DEFAULT_BOARD_NAME, DEFAULT_THEME_ID }

export function hasBingo(tiles: BingoTile[]): boolean {
  const grid: boolean[][] = []

  for (let r = 0; r < 5; r++) {
    grid[r] = []
    for (let c = 0; c < 5; c++) {
      const tile = tiles.find((t) => t.row === r && t.col === c)
      grid[r][c] = tile?.completed ?? false
    }
  }

  for (let r = 0; r < 5; r++) {
    if (grid[r].every(Boolean)) return true
  }

  for (let c = 0; c < 5; c++) {
    if (grid.every((row) => row[c])) return true
  }

  if ([0,1,2,3,4].every(i => grid[i][i])) return true

  if ([0,1,2,3,4].every(i => grid[i][4-i])) return true

  return false
}