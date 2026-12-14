const OverviewScoreBoard = ({
  text_content,
  size,
  background,
  rounded,
  padding,
  margin,
}) => {
  return (
    <>
      <div className={`${size} ${background} ${padding} ${margin} ${rounded}`}>
        {text_content}
      </div>
    </>
  );
};

export default OverviewScoreBoard;
