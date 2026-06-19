function Leaderboard({ scores }) {
    return (
      <div className="leaderboard">
        <h2>Leaderboard</h2>
  
        {scores.map((player, index) => (
          <div key={index} className="score-item">
            <span>{player.name}</span>
            <span>{player.score}</span>
          </div>
        ))}
      </div>
    )
  }
  
  export default Leaderboard