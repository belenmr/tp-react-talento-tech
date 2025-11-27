import { Button, Container, Row, Col, Card } from "react-bootstrap";
import { Link, useParams, useLocation } from "react-router-dom";

const ProductoDetalle = () => {

    const { id } = useParams();
    const location = useLocation();
    const producto = location.state?.producto;

    // Manejo de Producto No Encontrado
    if (!producto) {
        return (
            <Container className="my-5 text-center">
                <h2 className="text-danger">Error: Producto no encontrado.</h2>
                <p>El producto con ID {id} no pudo cargarse o no existe.</p>
                <Link to={`/productos`}>
                    <Button variant="primary">Volver a Productos</Button>
                </Link>
            </Container>
        );
    }

    // Renderizado del Detalle del Producto
    return (
        <Container className="py-5">
            <Row className="justify-content-center">
                <Col md={8} lg={6}>

                    <Card className="shadow-lg">

                        {/* Imagen del Producto */}
                        <Card.Img
                            variant="top"
                            src={producto.avatar}
                            alt={producto.nombre}
                            className="img-fluid"
                            style={{ maxHeight: '400px', objectFit: 'cover' }}
                        />

                        <Card.Body>
                            <Card.Title as="h2" className="text-primary mb-3">
                                {producto.nombre}
                            </Card.Title>

                            <Card.Subtitle className="mb-2 text-muted">
                                ID: {id}
                            </Card.Subtitle>

                            {/* Descripción y Precio */}
                            <Card.Text className="mt-3">
                                <p>
                                    <strong>Descripción: </strong>
                                    {producto.descripcion}
                                </p>
                                <p className="h4 text-success">
                                    Precio: **${producto.precio}**
                                </p>
                            </Card.Text>

                            <hr />

                            {/* Botón Volver */}
                            <Link to={`/productos`}>
                                <Button variant="secondary" className="w-100">
                                    Volver al Listado
                                </Button>
                            </Link>

                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default ProductoDetalle;


