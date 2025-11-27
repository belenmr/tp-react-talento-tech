import React from 'react';
import { Link, useNavigate } from 'react-router-dom'
import { useAuthContext } from '../context/AuthContext';
import { useCartContext } from '../context/CartContext';
import { FaShoppingCart } from 'react-icons/fa';
import { Navbar, Nav, Container, Badge, Button, NavItem } from 'react-bootstrap';

function MyNavbar() {
	const { usuario, isAuthenticated, cerrarSesion } = useAuthContext();
	const { vaciarCarrito, carrito } = useCartContext();
	const navigate = useNavigate();

	const totalItemsCarrito = carrito.reduce((total, item) => total + item.cantidad, 0);

	const manejarCerrarSesion = () => {
		navigate("/productos");
		setTimeout(() => {
			vaciarCarrito();
			cerrarSesion();
		}, 100);
	};

	// Estilo personalizado para el Navbar (color de fondo)
	const navbarStyle = {
		backgroundColor: '#179227ff',
	};

	// Componente de Enlace que se renderiza como Nav.Link (para manejar el NavLink activo de react-router)
	const CustomNavLink = React.forwardRef(({ children, to, className }, ref) => (
		<Nav.Link as={Link} to={to} ref={ref} className={className}>
			{children}
		</Nav.Link>
	));

	return (
		<>
			{/* Navbar de react-bootstrap. Usamos 'fixed="top"' y un color de fondo personalizado */}
			<Navbar collapseOnSelect expand="lg" fixed="top" variant="dark" style={navbarStyle}>
				<Container fluid>
					{/* Logo */}
					<Navbar.Brand as={Link} to="/">Juegos</Navbar.Brand>

					{/* Botón Toggler para dispositivos móviles */}
					<Navbar.Toggle aria-controls="responsive-navbar-nav" />

					{/* Contenido Colapsable */}
					<Navbar.Collapse id="responsive-navbar-nav">

						{/* Menú de Navegación (Izquierda) */}
						<Nav className="me-auto mb-2 mb-lg-0">
							<CustomNavLink to="/historia">Historia</CustomNavLink>
							<CustomNavLink to="/productos">Productos</CustomNavLink>
							{usuario?.nombre === "admin" && (
								<CustomNavLink to="/formulario-producto">Agregar Producto</CustomNavLink>
							)}
						</Nav>

						{/* Sección de Carrito y Usuario (Derecha) */}
						<Nav className="d-flex align-items-center gap-3">

							{/* Enlace del Carrito */}
							<CustomNavLink
								to="/pagar"
								className="d-flex align-items-center position-relative text-white" // text-white para asegurar el color
							>
								<span className="me-1">Carrito</span>
								<FaShoppingCart size={20} />
								{totalItemsCarrito > 0 && (
									// Posicionamiento de la insignia (Badge)
									<Badge
										bg="danger"
										pill
										className="position-absolute top-0 start-100 translate-middle"
										style={{ fontSize: '0.75rem' }} // Estilo para hacer el contador más pequeño
									>
										{totalItemsCarrito}
									</Badge>
								)}
							</CustomNavLink>

							{/* Autenticación */}
							{isAuthenticated ? (
								// Usuario Autenticado
								<NavItem className="d-flex align-items-center gap-2">
									<Nav.Text className="text-light fw-bold text-sm">
										Hola, **{usuario.nombre}**
									</Nav.Text>

									{usuario.nombre === "admin" && (
										<CustomNavLink to="/dashboard" className="btn btn-warning btn-sm fw-bold">
											Dashboard
										</CustomNavLink>
									)}

									<Button variant="outline-light" size="sm" onClick={manejarCerrarSesion}>
										Cerrar Sesión
									</Button>
								</NavItem>
							) : (
								// Usuario No Autenticado
								<CustomNavLink to="/iniciar-sesion" className="btn btn-primary btn-sm">Iniciar Sesión</CustomNavLink>
							)}

						</Nav>

					</Navbar.Collapse>
				</Container>
			</Navbar>

			<div style={{ height: '56px' }}></div>
		</>
	);
}

export default MyNavbar;