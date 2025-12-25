import Carousel from "../components/home/Carousel";
import Explore from "../components/home/Explore";
import Homepage from "../components/home/Homepage";
import RecentEvents from "../components/home/RecentEvents";
export default function Home() {
  return (
    <>
      <Homepage />
      <RecentEvents />
      <Carousel />
      <Explore />
    </>
  );
}
