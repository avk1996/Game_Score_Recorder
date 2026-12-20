import Header from "../sections/Header";
import Text from "../components/Text";
import Table from "../components/Table";
import ScoreChart from "../components/ScoreChart";
import { useLocation } from "react-router-dom";
import { useState } from "react";

const ScorePage = () => {
  const location = useLocation();
  const { game, playerNames } = location.state || {};
  let { columns } = location.state;
  const [rows, setRows] = useState(() => [Array(columns).fill("")]);

  const columnSums = Array.from({ length: columns }, (_, c) =>
    rows.reduce((sum, row) => sum + (parseFloat(row[c]) || 0), 0),
  );

  const addPlayer = () => {
    // columns = columns + 1;
    alert("WORK IN PROGRESS, THANK YOU FOR YOUR PAITENCE");
  };

  const totalSums = columnSums.reduce((item, sum) => sum + item);

  return (
    <>
      <Header content="Choose Another Game" />
      <div className="m-5 sm:flex sm:flex-col">
        <Text
          text_content={`${game.toUpperCase()}`}
          font_thickness="font-bold"
          font_size="text-sm"
          font_color="text-green-800"
        />
        <Text
          text_content="Player standing"
          font_thickness="font-bold"
          font_size="text-5xl"
          margin="mb-2"
        />
        <div className="flex flex-row justify-end font-bold">
          <button
            className="border-2 border-black bg-violet-300 rounded-r-full p-2 duration-300 hover:translate-x-1"
            onClick={() => addPlayer()}
          >
            Add Player
          </button>
        </div>
        <div className="mt-4 overflow-auto max-h-96 w-full">
          <Table
            number_of_columns={columns}
            playerRows={playerNames}
            columnSums={columnSums}
            rows={rows}
            setRows={setRows}
            game={game}
          />
          {/* {console.log("Player names: " + JSON.stringify(playerNames))} */}
        </div>
        <div className="flex flex-row font-mono">
          <div className="bg-violet-300 rounded-xl shadow p-4 w-full overflow-hidden">
            <ScoreChart columnSums={columnSums} players={playerNames} />
          </div>
        </div>
      </div>
    </>
  );
};

export default ScorePage;
