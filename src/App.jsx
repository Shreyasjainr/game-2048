import { useCallback, useEffect, useMemo, useState } from 'react'
import { initializeBoard, move as moveBoard, addRandomTile, canMove, has2048 } from './game/logic.js'
import { Board } from './components/Board.jsx'
import { Controls } from './components/Controls.jsx'
import { Scoreboard } from './components/Scoreboard.jsx'

export default function App() {
	const [size, setSize] = useState(4)
	const [board, setBoard] = useState(() => initializeBoard(size))
	const [score, setScore] = useState(0)
	const [won, setWon] = useState(false)
	const [over, setOver] = useState(false)

	const resetGame = useCallback((newSize) => {
		const nextSize = Number(newSize) || size
		setSize(nextSize)
		setBoard(initializeBoard(nextSize))
		setScore(0)
		setWon(false)
		setOver(false)
	}, [size])

	const handleMove = useCallback((direction) => {
		if (won || over) return
		const { board: moved, scoreGained, moved: didMove } = moveBoard(board, direction)
		if (!didMove) return
		let after = addRandomTile(moved)
		const nextScore = score + scoreGained
		const reached2048 = has2048(after)
		const noMoves = !canMove(after)
		setBoard(after)
		setScore(nextScore)
		if (reached2048) setWon(true)
		if (noMoves) setOver(true)
	}, [board, score, won, over])

	useEffect(() => {
		const onKey = (e) => {
			if (e.key.startsWith('Arrow')) e.preventDefault()
			switch (e.key) {
				case 'ArrowUp':
					return handleMove('up')
				case 'ArrowDown':
					return handleMove('down')
				case 'ArrowLeft':
					return handleMove('left')
				case 'ArrowRight':
					return handleMove('right')
				default:
					return
			}
		}
		window.addEventListener('keydown', onKey)
		return () => window.removeEventListener('keydown', onKey)
	}, [handleMove])

	const status = useMemo(() => {
		if (won) return 'You made 2048! Continue playing if you like.'
		if (over) return 'No more moves. Game Over.'
		return 'Use arrow keys or buttons to play.'
	}, [won, over])

	return (
		<div className="app">
			<h1>2048</h1>
			<Scoreboard score={score} size={size} status={status} />
			<div className="play-area">
				<Board board={board} size={size} />
				<Controls
					onMove={handleMove}
					onRestart={() => resetGame(size)}
					onChangeSize={(n) => resetGame(n)}
					currentSize={size}
				/>
			</div>
		</div>
	)
}

