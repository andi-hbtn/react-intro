import { Container, Row, Col, Button } from 'react-bootstrap';
import "./index.css";
const HomeBody = () => {
    return (
        <Container>
            <Row>
                <Col xs={12} md={4} lg={4}>
                    <div className='round mt-4 mb-4'></div>
                    <h2 className='text-center'>
                        Heading
                    </h2>
                    <p>
                        Donec sed odio dui. Etiam porta sem malesuada magna mollis euismod.
                        Nullam id dolor id nibh ultricies vehicula ut id elit.
                        Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
                        Praesent commodo cursus magna.
                    </p>
                    <Button className='btn btn-secondary'>View Details</Button>
                </Col>
                <Col xs={12} md={4} lg={4}>
                    <div className='round mt-4 mb-4'></div>
                    <h2 className='text-center'>
                        Heading
                    </h2>
                    <p>
                        Donec sed odio dui. Etiam porta sem malesuada magna mollis euismod.
                        Nullam id dolor id nibh ultricies vehicula ut id elit.
                        Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
                        Praesent commodo cursus magna.
                    </p>
                    <Button className='btn btn-secondary'>View Details</Button>
                </Col>
                <Col xs={12} md={4} lg={4}>
                    <div className='round mt-4 mb-4'></div>
                    <h2 className='text-center'>
                        Heading
                    </h2>
                    <p>
                        Donec sed odio dui. Etiam porta sem malesuada magna mollis euismod.
                        Nullam id dolor id nibh ultricies vehicula ut id elit.
                        Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
                        Praesent commodo cursus magna.
                    </p>
                    <Button className='btn btn-secondary'>View Details</Button>
                </Col>
            </Row>
        </Container>
    )
}

export default HomeBody;