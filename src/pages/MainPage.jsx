import Footer from "../sections/Footer";
import GameSection from "../sections/GameSection";
import Header from "../sections/Header";
import PlayerSeats from "../sections/PlayerSeats";
import Title from "../sections/Title";

const MainPage = () => {
  return (
    <>
      <Header />
      <div className="m-2 p-2">
        <Title />
        <GameSection />
        <PlayerSeats />
        <Footer />
      </div>
    </>
  );
};

export default MainPage;
