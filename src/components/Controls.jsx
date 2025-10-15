export function Controls({ onMove, onRestart, onChangeSize, currentSize }) {
	return (
		<div className="controls">
			<h2>Controls</h2>
			<div className="buttons">
				<div className="lr">
					<button onClick={() => onMove('up')} aria-label="Move up">↑</button>
				</div>
				<div className="lr">
					<button onClick={() => onMove('left')} aria-label="Move left">←</button>
					<button onClick={() => onMove('right')} aria-label="Move right">→</button>
				</div>
				<div className="lr">
					<button onClick={() => onMove('down')} aria-label="Move down">↓</button>
				</div>
			</div>
			<div className="toolbar">
				<label>
					Board size:
					<select value={currentSize} onChange={(e) => onChangeSize(Number(e.target.value))}>
						{[3, 4, 5, 6, 7, 8].map((n) => (
							<option key={n} value={n}>{n}×{n}</option>
						))}
					</select>
				</label>
				<button onClick={onRestart}>Restart</button>
			</div>
		</div>
	)
}

