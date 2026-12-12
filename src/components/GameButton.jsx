import { useState } from "react";

const GameButton = ({
  game_name,
  game_description,
  game_symbol,
  game_requirnment,
  game_type,
  symbol_bg,
}) => {
  const [select, setSelect] = useState("UNSELECTED");
  const [selectColor, setSelectColor] = useState("bg-gray-300");

  const handleSelection = () => {
    if (selectColor === "bg-gray-300") {
      setSelect("SELECTED");
      setSelectColor("bg-green-300");
    } else {
      setSelect("UNSELECTED");
      setSelectColor("bg-gray-300");
    }
  };

  return (
    <>
      <div className="flex flex-col border-2 rounded-xl bg-gray-100 p-5 m-5 hover:shadow-xl">
        <div className="flex flex-row justify-start">
          <div
            className={` ${symbol_bg} border-2 rounded-xl text-5xl pt-2 pb-2`}
          >
            {game_symbol}
          </div>
        </div>
        <div className="flex flex-row justify-between items-center p-2">
          <div className="text-black font-bold text-2xl">{game_name}</div>
          <div
            className={`${selectColor} rounded-xl p-2 font-mono font-semibold hover:shadow-lg`}
          >
            <button onClick={() => handleSelection()}>{select}</button>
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
