import Text from "./../components/Text";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

const Header = ({ content }) => {
  const navigate = useNavigate();

  const handlePageChange = () => {
    navigate("/");
  };

  return (
    <>
      <div className="flex flex-row justify-between p-2 m-2">
        <div>
          <Text
            text_content="♠️Cardroom"
            font_thickness="font-bold"
            font_size="text-2xl"
          />
        </div>
        <div>
          <Button
            rounded="rounded-lg"
            size=""
            font_thickness="font-semibold"
            background="bg-gray-200"
            font_color="text-green-900"
            content={content}
            padding="p-2"
            onClick={handlePageChange}
          />
        </div>
      </div>
    </>
  );
};

export default Header;
