import Button from "./../components/Button";

const Buttons = ({
  paddingEach,
  bgColorEach,
  fontColorEach,
  onSelect,
  changeColor,
  playerNo,
}) => {
  const values = ["2", "3", "4", "5", "6", "7", "8", "9", "10"];

  return (
    <>
      <div className="grid grid-cols-4 place-items-center sm:grid-cols-6 lg:grid-cols-10 lg:gap-0">
        {values.map((value) => {
          const isMatched = value === playerNo;
          return (
            <Button
              key={value}
              content={value}
              font_color={fontColorEach}
              font_thickness="font-bold"
              background={isMatched ? changeColor : bgColorEach}
              divPadMar={paddingEach}
              rounded="rounded-xl"
              padding="pr-4 pl-4 pt-2 pb-2"
              onClick={onSelect}
            />
          );
        })}
      </div>
    </>
  );
};

export default Buttons;
