import imagenFondo from '../assets/4386386.jpg';

function Inicio() {
	return (
		<div className="container p-4">
			<h1 className="display-4 mt-5 text-dark fw-bold">
				Bienvenido a Juegos
			</h1>
			<p className="lead mb-4 text-muted">
				Explora nuestra selección de productos.
			</p>
			<img
				src={imagenFondo}
				alt="Imagen de bienvenida"
				className="img-fluid rounded"
			/>

		</div>
	)
}

export default Inicio