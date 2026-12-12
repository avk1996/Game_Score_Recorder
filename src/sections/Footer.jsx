import Button from "../components/Button";
import Text from "../components/Text";

const Footer = () => {
  return (
    <>
      <div className="flex flex-row items-center">
        <Button
          content="Create Chart ➡️"
          font_color="text-white"
          background="bg-green-700"
          rounded="rounded-xl"
          margin="mr-2 mt-2"
          padding="p-2"
        />
        <Text
          text_content="Game is selected | you can switch the game by chossing the tile above"
          font_thickness="font-bold"
          font_size="text-2xl"
          extra_properties=""
        />
      </div>
    </>
  );
};

export default Footer;
