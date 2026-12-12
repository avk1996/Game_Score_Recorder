const Button = ({
  content,
  background,
  rounded,
  size,
  font_color,
  font_thickness,
  padding,
  margin,
}) => {
  return (
    <>
      <div
        className={`${background} ${rounded} ${size} ${font_color} ${font_thickness} ${margin} ${padding} hover:shadow-md`}
      >
        <button>{content}</button>
      </div>
    </>
  );
};

export default Button;
