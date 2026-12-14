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
        className={`${background} ${rounded} ${size} ${font_color} ${font_thickness} ${divPadMar} hover:shadow-md `}
      >
        <button
          className={`outline-2 outline-offset-2 outline-solid ${margin} ${padding}`}
          onClick={() => onClick?.(content)}
        >
          {content}
        </button>
      </div>
    </>
  );
};

export default Button;
