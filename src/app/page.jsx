import MadeIn from "./feature/home/component/MadeIn";
import HeroSlider from "./feature/hero-slider/components/HeroSlider";
import BrandStatement from "./feature/home/component/BrandStatement";
import Explore from "./feature/home/component/Explore";
import MarqueeBanner from "./feature/home/component/MarqueeBanner";
import NewArrivals, { CarouselSize, CarouselSpacing } from "./feature/home/component/NewArrivals";
import TempoSpotlight from "./feature/home/component/TempoLight";


export default function Page() {
  return (
    <>
    <HeroSlider />
    
    <BrandStatement />
    <NewArrivals />
    <Explore />
    
    <TempoSpotlight />
    <MarqueeBanner />
    <MadeIn />
    </>
  );
}