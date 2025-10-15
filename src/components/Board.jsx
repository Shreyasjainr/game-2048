import { Tile } from './Tile.jsx'

export function Board({ board, size }) {
	const gridStyle = {
		gridTemplateColumns: `repeat(${size}, 1fr)`,
		gridTemplateRows: `repeat(${size}, 1fr)`,
	}
	return (
		<div className="board" style={gridStyle} role="grid" aria-label="2048 board">
			{board.flatMap((row, r) =>
				row.map((value, c) => <Tile key={`${r}-${c}`} value={value} />)
			)}
		</div>
	)
}

