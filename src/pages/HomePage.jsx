import Footer from "../sections/Footer";
import GameSection from "../sections/GameSection";
import Header from "../sections/Header";
import PlayerSeats from "../sections/PlayerSeats";
import SelectPlayer from "./SelectPlayers";
import Title from "../sections/Title";
import { useState } from "react";

const HomePage = () => {
  const [playerNo, setPlayerNo] = useState(0);
  const [game, setGame] = useState("");
  const [highlightGame, setHighlightGame] = useState("bg-gray-200");
  const [highlightPlayerNumber, setHighlightPlayerNumber] =
    useState("bg-gray-200");

  const handleSelect = (value) => {
    setPlayerNo(value);
    setHighlightPlayerNumber("bg-green-400 text-white");
  };

  const handleGameSelect = (value) => {
    setGame(value);
    setHighlightGame("bg-green-200");
    console.log("Game set: " + value);
  };

  return (
    <>
      <Header content={`${playerNo} PLAYERS SELECTED`} />
      <div className="m-2 p-2">
        <Title />
        <GameSection
          selectGame={handleGameSelect}
          highlightGame={highlightGame}
          gameName={game}
        />
        <PlayerSeats
          handleSelect={handleSelect}
          playerNo={playerNo}
          changeColor={highlightPlayerNumber}
        />
        <Footer playerNo={playerNo} selectedGame={game} />
      </div>
    </>
  );
};

export default HomePage;
