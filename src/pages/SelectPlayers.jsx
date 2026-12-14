import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../components/Button";

const SelectPlayers = () => {
  const [playerRows, setPlayerRows] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  const { players, game } = location.state || {};

  useEffect(() => {
    setPlayerRows(
      Array.from({ length: players }, (_, index) => ({
        id: index + 1,
        p_name: "",
      })),
    );
  }, [players]);

  const handlePlayers = (id, playerName) => {
    setPlayerRows((prevRow) =>
      prevRow.map((player) =>
        player.id === id ? { ...player, p_name: playerName } : player,
      ),
    );
  };

  const onClose = () => {
    navigate("/");
  };

  const createChart = () => {
    navigate("/score_page", {
      state: {
        columns: players,
        game: game,
        playerNames: playerRows,
      },
    });
  };

  return (
    <>
      <div className="flex flex-col justify-center items-center w-full h-screen">
        <div className="flex flex-row justify-self-end p-2 m-2">
          <button onClick={() => onClose()}>❌</button>
        </div>
        <div className="bg-green-200 text-black rounded-lg">
          <div className="p-2">Enter Player Names for {game}</div>
          {playerRows.map((player) => (
            <div className="p-2" key={player.id}>
              <label className="p-2 m-2">Player {player.id}</label>
              <input
                className="rounded-sm font-mono"
                type="text"
                value={player.p_name}
                placeholder={`name ${player.id}`}
                onChange={(e) => handlePlayers(player.id, e.target.value)}
              />
            </div>
          ))}
        </div>
        <div className="">
          <Button
            content="Start Score Recorder"
            background="bg-green-200"
            rounded="rounded-lg"
            padding="p-2"
            margin="m-2"
            onClick={createChart}
          />
        </div>
      </div>
    </>
  );
};

export default SelectPlayers;
