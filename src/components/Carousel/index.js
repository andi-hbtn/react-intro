import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import dark from "../../images/dark.avif";
import green from "../../images/green.avif";

const HomeCarousel = () => {
    return (
        <Carousel>
            <div>
                <img src={dark} alt="carousel" />
                <p className="legend">Legend 1</p>
            </div>
            <div>
                <img src={green} alt="carousel" />
                <p className="legend">Legend 2</p>
            </div>
        </Carousel>
    )
}
export default HomeCarousel;