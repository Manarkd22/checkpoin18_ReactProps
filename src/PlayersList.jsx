import players from "./players";
import Player from "./player";
import "./player.css";

function PlayersList() {
  return (
    <div className="players-list">
      {players.map((player, index) => (
        <Player key={index} {...player} />
      ))}
    </div>
  );
}

export default PlayersList;
