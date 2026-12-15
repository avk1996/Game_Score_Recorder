import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Text from "../components/Text";

const Footer = ({ playerNo, selectedGame }) => {
  const navigate = useNavigate();
  let allow = playerNo === "0" || selectedGame === "";

  const selectPlayerNames = () => {
    if (!allow) {
      navigate("/select_player", {
        state: {
          players: playerNo,
          game: selectedGame,
        },
      });
    } else {
      alert("Please select players and a game");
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
          margin="mr-2 mt-3"
          padding="p-2"
          onClick={selectPlayerNames}
        />
        <Text
          text_content={`${selectedGame ? selectedGame : "Game"} is selected | you can switch the game by chossing the tile above`}
          font_thickness="font-bold"
          font_size="text-2xl"
          extra_properties="p-2"
        />
      </div>
    </>
  );
};

export default Footer;
