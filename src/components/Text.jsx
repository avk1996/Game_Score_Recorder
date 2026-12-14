const Text = ({
  text_content,
  font_thickness,
  font_size,
  font_color,
  margin,
  padding,
  extra_properties,
}) => {
  return (
    <>
      <div
        className={`${font_thickness} ${font_size} ${font_color} ${margin} ${padding} ${extra_properties}`}
      >
        <p>{text_content}</p>
      </div>
    </>
  );
};

export default Text;
