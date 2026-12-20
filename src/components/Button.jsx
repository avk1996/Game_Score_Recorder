const Button = ({
  content,
  background,
  rounded,
  size,
  font_color,
  font_thickness,
  padding,
  margin,
  divPadMar,
  onClick,
}) => {
  return (
    <>
      <div
        className={`${background} ${rounded} ${size} ${font_color} ${font_thickness} ${divPadMar} duration-300 ease-in-out hover:shadow-md hover:-translate-y-1`}
      >
        <button
          className={`${margin} ${padding}`}
          onClick={() => onClick?.(content)}
        >
          {content}
        </button>
      </div>
    </>
  );
};

export default Button;
