export function initializeBoard(size = 4) {
	let board = createEmptyBoard(size)
	board = addRandomTile(board)
	board = addRandomTile(board)
	return board
}

export function createEmptyBoard(size) {
	return Array.from({ length: size }, () => Array.from({ length: size }, () => 0))
}

export function getEmptyCells(board) {
	const empties = []
	for (let r = 0; r < board.length; r++) {
		for (let c = 0; c < board.length; c++) {
			if (board[r][c] === 0) empties.push([r, c])
		}
	}
	return empties
}

export function addRandomTile(board) {
	const empties = getEmptyCells(board)
	if (empties.length === 0) return board
	const [r, c] = empties[Math.floor(Math.random() * empties.length)]
	const value = Math.random() < 0.9 ? 2 : 4
	const copy = board.map((row) => row.slice())
	copy[r][c] = value
	return copy
}

export function has2048(board) {
	for (const row of board) {
		for (const v of row) if (v >= 2048) return true
	}
	return false
}

export function canMove(board) {
	if (getEmptyCells(board).length > 0) return true
	const size = board.length
	for (let r = 0; r < size; r++) {
		for (let c = 0; c < size; c++) {
			const v = board[r][c]
			if (r + 1 < size && board[r + 1][c] === v) return true
			if (c + 1 < size && board[r][c + 1] === v) return true
		}
	}
	return false
}

export function move(board, direction) {
	const size = board.length
	let working = board.map((row) => row.slice())
	// Normalize to left movement by rotating as needed
	if (direction === 'up') working = rotateLeft(working)
	if (direction === 'down') working = rotateRight(working)
	if (direction === 'right') working = flipRows(working)

	let totalGained = 0
	let moved = false
	const after = working.map((row) => {
		const { line, gained, didMove } = slideLeft(row)
		totalGained += gained
		moved = moved || didMove
		return line
	})

	// Undo normalization
	let restored = after
	if (direction === 'up') restored = rotateRight(restored)
	if (direction === 'down') restored = rotateLeft(restored)
	if (direction === 'right') restored = flipRows(restored)

	return { board: restored, scoreGained: totalGained, moved }
}

function slideLeft(row) {
	const size = row.length
	const nonZero = row.filter((v) => v !== 0)
	const merged = []
	let gained = 0
	for (let i = 0; i < nonZero.length; i++) {
		if (i + 1 < nonZero.length && nonZero[i] === nonZero[i + 1]) {
			const val = nonZero[i] * 2
			merged.push(val)
			gained += val
			i++
		} else {
			merged.push(nonZero[i])
		}
	}
	while (merged.length < size) merged.push(0)
	const didMove = !arraysEqual(row, merged)
	return { line: merged, gained, didMove }
}

function rotateLeft(grid) {
	const n = grid.length
	const out = createEmptyBoard(n)
	for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) out[n - c - 1][r] = grid[r][c]
	return out
}

function rotateRight(grid) {
	const n = grid.length
	const out = createEmptyBoard(n)
	for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) out[c][n - r - 1] = grid[r][c]
	return out
}

function flipRows(grid) {
	return grid.map((row) => row.slice().reverse())
}

function arraysEqual(a, b) {
	if (a.length !== b.length) return false
	for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false
	return true
}

