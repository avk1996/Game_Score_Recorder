import Button from "./../components/Button";

const Buttons = ({ paddingEach, bgColorEach, fontColorEach }) => {
  return (
    <>
      <div className="flex flex-row size-10 items-center">
        <Button
          content="1"
          font_color={fontColorEach}
          background={bgColorEach}
          rounded="rounded-xl"
          margin="mr-2 mt-2"
          padding={paddingEach}
          size=""
        />
        <Button
          content="2"
          font_color={fontColorEach}
          background={bgColorEach}
          rounded="rounded-xl"
          margin="mr-2 mt-2"
          padding={paddingEach}
          size=""
        />
        <Button
          content="3"
          font_color={fontColorEach}
          background={bgColorEach}
          rounded="rounded-xl"
          margin="mr-2 mt-2"
          padding={paddingEach}
          size=""
        />
        <Button
          content="4"
          font_color={fontColorEach}
          background={bgColorEach}
          rounded="rounded-xl"
          margin="mr-2 mt-2"
          padding={paddingEach}
          size=""
        />
        <Button
          content="5"
          font_color={fontColorEach}
          background={bgColorEach}
          rounded="rounded-xl"
          margin="mr-2 mt-2"
          padding={paddingEach}
          size=""
        />
        <Button
          content="6"
          font_color={fontColorEach}
          background={bgColorEach}
          rounded="rounded-xl"
          margin="mr-2 mt-2"
          padding={paddingEach}
          size=""
        />
        <Button
          content="7"
          font_color={fontColorEach}
          background={bgColorEach}
          rounded="rounded-xl"
          margin="mr-2 mt-2"
          padding={paddingEach}
          size=""
        />
        <Button
          content="8"
          font_color={fontColorEach}
          background={bgColorEach}
          rounded="rounded-xl"
          margin="mr-2 mt-2"
          padding={paddingEach}
          size=""
        />
      </div>
    </>
  );
};

export default Buttons;
