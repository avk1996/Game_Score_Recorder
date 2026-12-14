import Header from "../sections/Header";
import Text from "../components/Text";
import Table from "../components/Table";
import OverviewScoreBoard from "../components/OverviewScoreBoard";
import { useLocation } from "react-router-dom";

const ScorePage = () => {
  const location = useLocation();
  const { columns, game, playerNames } = location.state || {};

  return (
    <>
      <Header content="⮜ Choose Another Game" />
      <div className="m-5">
        <div>
          <p>{game}</p>
        </div>
        <div>
          <Text text_content="Player standing" />
        </div>
        <div>
          <Text text_content="Scores, round-by-round trends and ranks for the table" />
        </div>
        <div className="flex flex-row justify-evenly items-center">
          <OverviewScoreBoard
            text_content={`${columns} Players`}
            background="bg-green-200"
            rounded="rounded-lg"
            size="w-1/3 h-24"
            padding="p-2"
            margin="m-2"
          />
          <OverviewScoreBoard
            text_content="Rounds"
            background="bg-blue-200"
            rounded="rounded-lg"
            size="w-1/3 h-24"
            padding="p-2"
            margin="m-2"
          />
          <OverviewScoreBoard
            text_content="Total"
            background="bg-pink-200"
            size="w-1/3 h-24"
            rounded="rounded-lg"
            padding="p-2"
            margin="m-2"
          />
        </div>
        <div>
          <Table number_of_columns={columns} playerRows={playerNames} />
          {/* {console.log("Player names: " + JSON.stringify(playerNames))} */}
        </div>
        <div>
          <p>Rank & Score Trends</p>
        </div>
      </div>
    </>
  );
};

export default ScorePage;
