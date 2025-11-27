import React from 'react'
import { Link } from 'react-router-dom'

function Historia() {
  return (
    <>
      <h1 className="display-4 mt-5 text-dark fw-bold">Historia</h1>
      <hr />
      <div style={{ width: '75%', margin: '0 auto' }}>

        <p className="lead mb-4 text-muted">Los juegos de mesa han evolucionado a lo largo de la historia de una forma sorprendente. Desde hace varios siglos, este tipo de juegos han sido una de las alternativas más usadas para los momentos de ocio, aprendizaje y entretenimiento de la sociedad. Los inicios de estos juegos se remontan a épocas muy antiguas, pero han conseguido integrarse en la actualidad en las distintas culturas de todo el mundo.</p>

        <h5 className="lead mb-4 text-muted">Los juegos de mesa en la antigüedad</h5>
        <p className="lead mb-4 text-muted">En diversas partes del mundo, como en el Antiguo Egipto, Roma o la China Imperial, se han encontrado tableros y distintos tipos de piezas en excavaciones arqueológicas que datan de hace cientos de años, y que han resultado ser partes y componentes de juegos de mesa de aquel entonces. Estos primeros juegos estaban basados en la cultura, la sociedad y las tradiciones y creencias de aquellas épocas, y se utilizaban como métodos de enseñanza y estrategia.</p>
        <p className="lead mb-4 text-muted">Durante la Edad Media, los juegos de mesa continuaron evolucionando. Juegos como el ajedrez ganaron popularidad y expandieron su influencia a través de Europa y Asia. La complejidad estratégica de este juego, así como su simbolismo atrajeron a nobles y plebeyos por igual. El ajedrez no solo era exclusivamente un modo de entretenimiento, sino también una herramienta para enseñar estrategia militar y desarrollar habilidades mentales.</p>
        <p className="lead mb-4 text-muted">Con la llegada del Renacimiento, los juegos de mesa se convirtieron en una manifestación de la creatividad y el pensamiento innovador de la época. Surgieron juegos nuevos y modificaciones de los existentes, incorporando elementos matemáticos, estratégicos e incluso morales. Este es el caso del nacimiento de uno de los juegos más famosos hoy en día, como el famoso «Juego de la Oca».</p>
        <p className="lead mb-4 text-muted">Además, tras el surgimiento de la imprenta y la creciente alfabetización de la población durante este periodo favoreció la difusión masiva de juegos de mesa. Los manuales y libros que explicaban las reglas de los juegos se convirtieron en parte integral de la literatura de la época.</p>
        <p className="lead mb-4 text-muted">Por lo tanto, la Edad Media y el Renacimiento marcaron un punto crucial en la evolución de los juegos de mesa. No solo preservaron y adaptaron los juegos antiguos. También fueron períodos de creatividad, innovación y difusión de nuevos juegos que actualmente influyen con notoriedad en la industria.</p>
        <h5 className="lead mb-4 text-muted"> Los juegos de mesa en la antigüedad</h5>
        <p className="lead mb-4 text-muted">Fue en la Era Moderna y tras la Revolución Industrial cuando tuvo lugar una explosión de la creatividad en lo que a juegos de mesa y entretenimiento se refiere. Surgieron en el siglo XX juegos como el Monopoly o el Scrabble, convirtiéndose en íconos culturales y enamorando a generaciones enteras de familias.</p>
        <p className="lead mb-4 text-muted">Tras la llegada de lo que se conoce como la nueva Era Digital, los juegos de mesa han encontrado un nuevo lugar en las plataformas online y las aplicaciones móviles. Esta combinación entre lo físico y lo digital ha ampliado enormemente el alcance y la accesibilidad de los juegos de mesa. Han logrado atraer a una nueva generación de jugadores permitiéndoles jugar prácticamente en cualquier momento y lugar.</p>
        <p className="lead mb-4 text-muted">A día de hoy, la diversidad que existe alrededor de los juegos de mesa es enorme. Podemos encontrar desde juegos tradicionales clásicos, hasta otros más innovadores enfocados en estrategia, e incluso licenciados, que se basan en las historias o personajes de series y películas actuales.</p>
        <p className="lead mb-4 text-muted">La industria de los juegos de mesa continúa creciendo, adaptándose a las preferencias cambiantes de la sociedad y manteniendo viva una tradición centenaria. Más que simples maneras de entretenimiento, los juegos de mesa son testimonios vivos de la historia y la evolución cultural de la humanidad. Logrando establecer puentes entre generaciones y transmitiendo conocimientos  a través de la diversión.</p>
        <p className="lead mb-2 text-muted">Fuente: <a href="https://www.nhfournier.es/blog/historia-y-evolucion-de-los-juegos-de-mesa/">https://www.nhfournier.es/blog/historia-y-evolucion-de-los-juegos-de-mesa/</a></p>
        <Link to="/"><button className="btn btn-outline-secondary">Volver al Inicio</button></Link>
      </div>
    </>
  )
}

export default Historia