const Button = ({
  content,
  background,
  rounded,
  size,
  font_color,
  font_thickness,
  padding,
  margin,
  onClick,
}) => {
  return (
    <>
      <div
        className={`${background} ${rounded} ${size} ${font_color} ${font_thickness} ${margin} ${padding} hover:shadow-md`}
      >
        <button onClick={() => onClick?.(content)}>{content}</button>
      </div>
    </>
  );
};

export default Button;
