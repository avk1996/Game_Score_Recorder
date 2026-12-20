import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Text from "../components/Text";
import { useState, useEffect } from "react";

const Footer = ({ playerNo, selectedGame }) => {
  const navigate = useNavigate();
  const [zoom, setZoom] = useState(false);
  let allow = playerNo === "0" || selectedGame === "";

  // for player selections
  const [playerRows, setPlayerRows] = useState([]);

  useEffect(() => {
    setPlayerRows(
      Array.from({ length: playerNo }, (_, index) => ({
        id: index + 1,
        p_name: "",
      })),
    );
  }, [playerNo]);

  const createChart = () => {
    navigate("/score_page", {
      state: {
        columns: playerNo,
        game: selectedGame,
        playerNames: playerRows,
      },
    });
  };

  const handlePlayers = (id, playerName) => {
    setPlayerRows((prevRow) =>
      prevRow.map((player) =>
        player.id === id ? { ...player, p_name: playerName } : player,
      ),
    );
  };

  const onClose = () => {
    setZoom(false);
  };

  const selectPlayerNames = () => {
    if (!allow) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      setZoom(true);
    } else {
      alert("Please select Players and a Game");
    }
  };

  return (
    <>
      <div className="flex flex-row items-center">
        <Button
          content="Start ▶︎"
          font_color="text-white"
          background="bg-green-700"
          rounded="rounded-xl"
          divPadMar="p-2"
          onClick={selectPlayerNames}
        />
        <Text
          text_content={`${selectedGame ? selectedGame + " is" : "Game is not"} selected`}
          font_thickness="font-semibold"
          font_size="text-xl"
          extra_properties="p-2"
        />
      </div>
      {/* <SelectPlayers zoom={zoom} /> */}
      <div
        className={`
          absolute inset-0 flex flex-col items-center justify-center
          transition-transform duration-400 ease-in-out backdrop-blur-sm
          ${zoom ? "scale-100" : "scale-0"}
        `}
      >
        <div className="flex flex-row justify-self-end p-2 m-2 delay-75 duration-300 hover:-translate-y-1">
          <button onClick={() => onClose()}>❌</button>
        </div>
        <div className="bg-violet-300 text-black border-2 border-black duration-300 hover:-translate-y-1">
          <div className="p-2">Enter Player Names for {selectedGame}</div>
          {playerRows.map((player) => (
            <div className="p-2" key={player.id}>
              <label className="p-2 m-2 font-mono">Player {player.id}</label>
              <input
                className="rounded-xl font-mono scale-90 bg-pink-200 border-2 border-black text-center hover:border-green-500 "
                type="text"
                value={player.p_name}
                placeholder={`name ${player.id}`}
                onChange={(e) => handlePlayers(player.id, e.target.value)}
              />
            </div>
          ))}
        </div>
        <div className="mt-4">
          <Button
            content="Start Score Recorder ▶︎"
            background="bg-green-500 text-white"
            rounded="rounded-lg"
            font_thickness="font-bold"
            font_color="font-mono"
            padding="p-2"
            margin="m-2"
            onClick={createChart}
          />
        </div>
      </div>
    </>
  );
};

export default Footer;
