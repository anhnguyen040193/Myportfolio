const FlipComponent = () => {
  return (
    <div className="flip-container">
      <div className="flipper">
        {/* Front of the button */}
        <div className="front">
          Front Button
        </div>

        {/* Back of the button */}
        <div className="back">
          Back Button
        </div>
      </div>
    </div>
  )
}

export default FlipComponent;