import { useState } from "react";
import GameButton from "../components/GameButton";
const GameSection = ({ selectGame, gameName }) => {
  const GAMES = [
    {
      name: "Rummy",
      description: "A classic game to build sets and game",
      symbol: "♠️",
      symbolBg: "bg-green-300",
      requirement: "2 to 10 players",
      type: "Classic",
    },
    {
      name: "7 Of Hearts",
      description: "Strategic card game with betting rounds",
      symbol: "♥️",
      symbolBg: "bg-red-300",
      requirement: "2 to 9 players",
      type: "Strategy",
    },
    {
      name: "Licence",
      description: "Fast-paced three-card showdown",
      symbol: "♦️",
      symbolBg: "bg-yellow-300",
      requirement: "3 to 6 players",
      type: "Classic",
    },
  ];

  return (
    <>
      <div className="grid grid-cols-3">
        {GAMES.map((game) => (
          <GameButton
            key={game.name}
            game_name={game.name}
            game_description={game.description}
            game_symbol={game.symbol}
            symbol_bg={game.symbolBg}
            game_requirnment={game.requirement}
            game_type={game.type}
            handleSelection={selectGame}
            selectedColor={
              gameName === game.name ? "bg-green-200" : "bg-gray-200"
            }
          />
        ))}
      </div>
    </>
  );
};

export default GameSection;
