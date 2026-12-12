import GameButton from "../components/GameButton";
const GameSection = () => {
  return (
    <>
      <div className="grid grid-cols-3">
        <GameButton
          game_name="Rummy"
          game_description="A classic game to build sets and game"
          game_symbol="♠️"
          symbol_bg="bg-green-300"
          game_requirnment="2 to 10 players"
          game_type="Classic"
        />
        <GameButton
          game_name="Hearts"
          game_description="Follow the suits, watch the hearts"
          game_symbol="♥️"
          symbol_bg="bg-pink-300"
          game_requirnment="2 to 10 players"
          game_type="Classic"
        />
        <GameButton
          game_name="Licence"
          game_description="A Lively table game for crew"
          game_symbol="♦️"
          symbol_bg="bg-blue-300"
          game_requirnment="2 to 10 players"
          game_type="Classic"
        />
      </div>
    </>
  );
};

export default GameSection;
