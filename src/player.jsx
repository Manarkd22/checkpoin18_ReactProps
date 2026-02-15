
import Card from 'react-bootstrap/Card';
import PropTypes from "prop-types"; 
import "./player.css";
import { FlagIcon, TeamIcon, NumberIcon, AgeIcon } from "./Icons";

// Les props sont destructurées en paramètres
function Player({ name, team, nationality, jerseyNumber, age, imageUrl }) {
  return (
    // Conteneur principal de la carte 
    <Card className="player-card">
      {/* Image du joueur, couverture en haut de la carte */}
      <Card.Img className="player-img" variant="top" src={imageUrl} />
      <Card.Body className="player-body">
        {/* Titre : nom du joueur */}
        <Card.Title className="player-name">{name}</Card.Title>
        {/* Texte : autres informations du joueur */}
        <Card.Text className="player-info">
          <span className="info-row"><TeamIcon /> <strong>Équipe:</strong> {team}</span>
          <span className="info-row"><FlagIcon /> <strong>Nationalité:</strong> {nationality}</span>
          <span className="info-row"><NumberIcon /> <strong>Numéro:</strong> {jerseyNumber}</span>
          <span className="info-row"><AgeIcon /> <strong>Âge:</strong> {age}</span>
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

Player.defaultProps = {
  name: "Inconnu",
  team: "Inconnue",
  nationality: "Inconnue",
  jerseyNumber: 0,
  age: 0,
  imageUrl: "https://via.placeholder.com/150"
};

Player.propTypes = {
  name: PropTypes.string,
  team: PropTypes.string,
  nationality: PropTypes.string,
  jerseyNumber: PropTypes.number,
  age: PropTypes.number,
  imageUrl: PropTypes.string,
};

export default Player;
