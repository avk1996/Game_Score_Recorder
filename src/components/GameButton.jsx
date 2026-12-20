import { useState } from "react";

const GameButton = ({
  game_name,
  game_description,
  game_symbol,
  game_requirnment,
  game_type,
  symbol_bg,
  handleSelection,
  selectedColor,
}) => {
  return (
    <>
      <div
        className="flex flex-col border-2 rounded-xl bg-gray-100 p-5 m-5 transition-all ease-in-out  hover:from-purple-700 hover:to-pink-600
  hover:shadow-lg hover:shadow-purple-500/30
  hover:scale-[1.02]"
      >
        <div className="flex flex-row justify-start">
          <div
            className={` ${symbol_bg} border-2 rounded-xl text-5xl pt-2 pb-2 duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-black`}
          >
            {game_symbol}
          </div>
        </div>
        <div className="flex flex-row justify-between items-center p-2">
          <div className="text-black font-bold text-2xl">{game_name}</div>
          <div
            className={`${selectedColor} rounded-xl p-2 font-mono border-2 font-semibold delay-100 transition-all ease-in hover:from-purple-700 hover:to-pink-600 hover:shadow-lg hover:shadow-black-500/30 hover:border-black`}
          >
            <button onClick={() => handleSelection?.(game_name)}>select</button>
          </div>
        </div>
        <div className="font-light p-2">{game_description}</div>
        <div className="font-semibold text-sm p-2">
          {game_requirnment} | {game_type}
        </div>
      </div>
    </>
  );
};

export default GameButton;
