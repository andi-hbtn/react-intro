import Header from "../../components/Header";
// import HomeCarousel from "../../components/Carousel";
import CarouselBootstrap from "../../components/CarouselBootstrap";
import HomeBody from "../../components/Body";
import FooterHome from "../../components/Footer";

const HomePage = () => {
    return (
        <div>
            <Header />
            {/* <HomeCarousel /> */}
            <CarouselBootstrap />
            <HomeBody />
            <FooterHome />
        </div>
    )
}

export default HomePage;