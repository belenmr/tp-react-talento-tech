import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
// Importamos los componentes de react-bootstrap
import { Container, Row, Col, Card, Form, Button, Alert } from "react-bootstrap";

export default function IniciarSesion() {
	const { iniciarSesion } = useAuthContext();
	const navigate = useNavigate();
	const ubicacion = useLocation();

	const [formulario, setFormulario] = useState({ nombre: "", email: "" });
	const [errorCredencial, setErrorCredencial] = useState(false); // Nuevo estado para manejar errores

	const manejarEnvio = (e) => {
		e.preventDefault();
		setErrorCredencial(false); // Resetear error

		// Verificar credenciales (admin/1234@admin)
		if (formulario.nombre === "admin" && formulario.email === "1234@admin") {
			localStorage.setItem("authEmail", formulario.email);
			iniciarSesion("admin", formulario.email);
			navigate("/dashboard");
		}
		// Lógica para usuarios normales - SOLO si NO es admin
		else if (
			formulario.nombre &&
			formulario.email &&
			formulario.nombre !== "admin"
		) {
			localStorage.setItem("authEmail", formulario.email);
			iniciarSesion(formulario.nombre, formulario.email);

			// Si venía del carrito, redirige a pagar
			if (ubicacion.state?.carrito) {
				navigate("/pagar", { state: { carrito: ubicacion.state.carrito } });
			} else {
				navigate("/productos");
			}
		} else {
			// Usar el estado para mostrar un mensaje de error limpio con Alert de Bootstrap
			setErrorCredencial(true);
		}
	};

	const manejarCambio = (e) => {
		const { name, value } = e.target;
		setFormulario({ ...formulario, [name]: value });
	};

	return (
		// Centrar el formulario en la pantalla
		<Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
			<Row className="w-100">
				<Col md={6} lg={4} className="mx-auto">

					<Card className="shadow-lg p-3">
						<Card.Body>
							<Card.Title as="h1" className="text-center mb-4">
								Inicia sesión para continuar
							</Card.Title>

							{/* Muestra alerta de error si las credenciales son incorrectas */}
							{errorCredencial && (
								<Alert variant="danger" onClose={() => setErrorCredencial(false)} dismissible>
									Credenciales inválidas. Verifica tu nombre y email.
								</Alert>
							)}

							{/* Formulario de react-bootstrap */}
							<Form onSubmit={manejarEnvio}>

								<Form.Group className="mb-3" controlId="formNombre">
									<Form.Label>Nombre completo</Form.Label>
									<Form.Control
										type="text"
										placeholder="Escribe tu nombre completo"
										name="nombre"
										value={formulario.nombre}
										onChange={manejarCambio}
										required
									/>
								</Form.Group>

								<Form.Group className="mb-4" controlId="formEmail">
									<Form.Label>Email</Form.Label>
									<Form.Control
										type="email"
										placeholder="nombre@ejemplo.com"
										name="email"
										value={formulario.email}
										onChange={manejarCambio}
										required
									/>
								</Form.Group>

								{/* Botones */}
								<div className="d-grid gap-2">
									<Button variant="success" type="submit" size="lg">
										Iniciar Sesión
									</Button>
									<Button variant="outline-secondary" size="lg" onClick={() => navigate("/productos")}>
										Cancelar
									</Button>
								</div>
							</Form>

							<div className="mt-4 pt-2 border-top">
								<p className="text-muted text-center" style={{ fontSize: "0.8rem" }}>
									<strong>Credenciales de prueba para Dashboard:</strong>
									<br />
									Nombre: admin | Email: 1234@admin
								</p>
							</div>
						</Card.Body>
					</Card>

				</Col>
			</Row>
		</Container>
	);
}