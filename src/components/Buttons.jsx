import { useState } from "react";
import Button from "./../components/Button";

const Buttons = ({ paddingEach, bgColorEach, fontColorEach, onSelect }) => {
  const values = ["2", "3", "4", "5", "6", "7", "8", "9", "10"];

  return (
    <>
      <div className="flex flex-row size-10 items-center">
        {values.map((value) => (
          <Button
            key={value}
            content={value}
            font_color={fontColorEach}
            background={bgColorEach}
            padding={paddingEach}
            rounded="rounded-xl"
            margin="mr-2 mt-2"
            onClick={onSelect}
          />
        ))}
      </div>
    </>
  );
};

export default Buttons;
