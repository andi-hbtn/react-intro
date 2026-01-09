import Carousel from 'react-bootstrap/Carousel';
import dark from "../../images/dark.avif";
import green from "../../images/green.avif";

const CarouselBootstrap = () => {
    return (
        <Carousel>
            <Carousel.Item>
                <img src={dark} text="First slide" alt='First slide' className='w-100' />
                <Carousel.Caption>
                    <h3>First slide label</h3>
                    <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img src={green} text="Second slide" alt='Second slide' className='w-100' />
                <Carousel.Caption>
                    <h3>Second slide label</h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </Carousel.Caption>
            </Carousel.Item>
        </Carousel>
    );
}

export default CarouselBootstrap;