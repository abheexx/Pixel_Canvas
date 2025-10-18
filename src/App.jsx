import { useState, useEffect } from 'react'

const GRID_SIZE = 16
const COLORS = {
  sand: '#d9c6b0',
  mint: '#a0c1b8',
  rose: '#e9b4b4',
  blank: '#fefbf6'
}

function App() {
  const [grid, setGrid] = useState(() => 
    Array(GRID_SIZE).fill().map(() => Array(GRID_SIZE).fill(COLORS.blank))
  )
  const [selectedColor, setSelectedColor] = useState(COLORS.sand)

  // Load grid from localStorage on component mount
  useEffect(() => {
    const savedGrid = localStorage.getItem('pixelcanvas-grid')
    if (savedGrid) {
      try {
        const parsedGrid = JSON.parse(savedGrid)
        setGrid(parsedGrid)
      } catch (error) {
        console.error('Error loading grid from localStorage:', error)
      }
    }
  }, [])

  // Save grid to localStorage whenever grid changes
  useEffect(() => {
    localStorage.setItem('pixelcanvas-grid', JSON.stringify(grid))
  }, [grid])

  const handlePixelClick = (row, col) => {
    setGrid(prevGrid => {
      const newGrid = [...prevGrid]
      newGrid[row] = [...newGrid[row]]
      
      // If clicking the same color, set to blank, otherwise set to selected color
      if (newGrid[row][col] === selectedColor) {
        newGrid[row][col] = COLORS.blank
      } else {
        newGrid[row][col] = selectedColor
      }
      
      return newGrid
    })
  }

  const clearCanvas = () => {
    setGrid(Array(GRID_SIZE).fill().map(() => Array(GRID_SIZE).fill(COLORS.blank)))
  }

  return (
    <div>
      <h1 className="title">PIXELCANVAS</h1>
      
      <div className="canvas-container">
        {/* Pixel Grid */}
        <div className="pixel-grid">
          {grid.map((row, rowIndex) =>
            row.map((color, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className="pixel"
                style={{ backgroundColor: color }}
                onClick={() => handlePixelClick(rowIndex, colIndex)}
              />
            ))
          )}
        </div>

        {/* Color Palette */}
        <div className="color-palette">
          {Object.entries(COLORS).filter(([name]) => name !== 'blank').map(([name, color]) => (
            <button
              key={name}
              className={`color-button ${selectedColor === color ? 'selected' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => setSelectedColor(color)}
              title={name.charAt(0).toUpperCase() + name.slice(1)}
            />
          ))}
        </div>

        {/* Clear Button */}
        <div className="clear-button">
          <button
            onClick={clearCanvas}
            className="clear-btn"
          >
            Clear Canvas
          </button>
        </div>
      </div>
    </div>
  )
}

export default App