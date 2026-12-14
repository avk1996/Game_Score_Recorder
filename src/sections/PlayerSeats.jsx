import Text from "../components/Text";
import Buttons from "../components/Buttons";

const PlayerSeats = ({ handleSelect, playerNo, changeColor }) => {
  return (
    <>
      <div className="flex flex-row items-center">
        <div>
          <Text
            text_content="How many players?"
            font_thickness="font-bold"
            font_size="text-xl"
            margin="m-2"
            padding="p-2"
          />
        </div>
        <div>
          <Text
            text_content={`${playerNo} seats`}
            font_thickness="font-bold"
            font_size="text-xl"
            font_color="text-green-800"
            extra_properties="bg-green-100 rounded-2xl"
            padding="p-2"
          />
        </div>
      </div>
      <div>
        <Text
          text_content="Players names and scores are ready to review on the next screen."
          font_thickness="font-thin"
          font_size="text-sm"
        />
      </div>
      <div className="mt-2 mb-2">
        <Buttons
          paddingEach="mt-2 mb-2 mr-2 ml-2"
          bgColorEach="bg-gray-300"
          fontColorEach="text-bold text-green-900"
          onSelect={handleSelect}
          changeColor={changeColor}
          playerNo={playerNo}
        />
      </div>
    </>
  );
};

export default PlayerSeats;
