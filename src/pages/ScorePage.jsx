import Header from "../sections/Header";
import Text from "../components/Text";
import Table from "../components/Table";
import ScoreChart from "../components/ScoreChart";
import { useLocation } from "react-router-dom";
import { useState } from "react";

const ScorePage = () => {
  const location = useLocation();
  const { columns, game, playerNames } = location.state || {};

  const [rows, setRows] = useState(() => [Array(columns).fill("")]);

  const columnSums = Array.from({ length: columns }, (_, c) =>
    rows.reduce((sum, row) => sum + (parseFloat(row[c]) || 0), 0),
  );

  const totalSums = columnSums.reduce((item, sum) => sum + item);

  return (
    <>
      <Header content="⮜ Choose Another Game" />
      <div className="m-5">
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
        <div className="flex flex-row">
          <div className="font-mono flex flex-col items-center">
            <div className="bg-green-200 rounded-lg h-1/2 p-2 m-2 w-28">
              Players
              <br />
              <span className="font-bold">{columns}</span>
            </div>
            <div className="bg-pink-200 rounded-lg h-1/2 p-2 m-2 w-28">
              Total <br /> <span>{totalSums}</span>
            </div>
          </div>
          <div className="bg-gray-300 rounded-xl shadow p-4 w-full lg:w-1/3 overflow-hidden">
            <ScoreChart columnSums={columnSums} players={playerNames} />
          </div>
        </div>
      </div>
    </>
  );
};

export default ScorePage;
