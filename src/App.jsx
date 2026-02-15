import PlayersList from "./PlayersList";
import "./App.css";
import { BallIcon } from "./Icons";

function App() {
  return (
    <div className="app-container">
      <header className="header-banner">
        <div className="header-inner">
          <BallIcon size={28} />
          <h1 className="app-title">Le Monde du Football</h1>
          <span className="header-sub">Cartes de joueurs </span>
        </div>
      </header>

      <main className="content-panel">
        <PlayersList />
      </main>
    </div>
  );
}

export default App;
