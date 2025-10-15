export function Scoreboard({ score, size, status }) {
	return (
		<div className="scoreboard">
			<div className="stats">
				<div className="score">Score: {score}</div>
				<div className="size">Board: {size}×{size}</div>
			</div>
			<div className="status">{status}</div>
		</div>
	)
}

