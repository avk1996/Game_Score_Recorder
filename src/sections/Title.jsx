import Text from "./../components/Text";

const Title = () => {
  return (
    <>
      <div>
        <Text
          text_content="YOUR NEXT GAME"
          font_thickness="font-bold"
          font_size="text-sm"
          font_color="text-green-800"
        />
        <Text
          text_content="Choose a game. Start the table"
          font_thickness="font-bold"
          font_size="text-5xl"
        />
        <Text
          text_content="Pick a favorite, choose the number of players, and turn the next round into a scoreboard"
          font_thickness="font-thin"
          font_size="text-sm"
          extra_properties="mt-3"
        />
      </div>
    </>
  );
};

export default Title;
