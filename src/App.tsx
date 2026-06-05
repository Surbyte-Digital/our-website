import './App.css'
import logoSymbol from './assets/logo_color.webp'

function App() {
  return (
    <>
      <header>
        <img src={logoSymbol} alt="Surbyte" className="logo" />
        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#que-hacemos">Qué hacemos</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <section id="inicio">
        <h1>
          Hacemos webs
          <span>para gente que no tiene tiempo de hacerse una</span>
        </h1>
        <p>
          Somos tres amigos que diseñamos y desarrollamos páginas web
          para pequeños negocios, autónomos y proyectos que necesitan
          presencia online sin complicaciones.
        </p>
        <a href="#contacto" className="btn">Háblanos</a>
      </section>

      <section id="que-hacemos">
        <h2>Qué hacemos</h2>
        <div className="grid">
          <article>
            <h3>Páginas informativas</h3>
            <p>Tu negocio con una web limpia, rápida y lista en días.</p>
          </article>
          <article>
            <h3>Landing pages</h3>
            <p>Una página única para campañas, lanzamientos o captar clientes.</p>
          </article>
          <article>
            <h3>Catálogos online</h3>
            <p>Muestra tus productos o servicios con un diseño a medida.</p>
          </article>
        </div>
      </section>

      <section id="proyectos">
        <h2>Proyectos</h2>
        <p className="section-desc">
          Algunos de los proyectos en los que hemos trabajado.
        </p>
        <div className="proyectos-grid">
          <article className="proyecto-card">
            <div className="proyecto-fecha">Mayo 2026</div>
            <h3>Panadería La Espiga</h3>
            <p>Web informativa con carta online, horarios y ubicación. Diseño limpio y responsive.</p>
            <a href="#" className="proyecto-link">Ver proyecto →</a>
          </article>
          <article className="proyecto-card">
            <div className="proyecto-fecha">Marzo 2026</div>
            <h3>Estudio Jurídico MCV</h3>
            <p>Landing page profesional con presentación del equipo, áreas de práctica y formulario de contacto.</p>
            <a href="#" className="proyecto-link">Ver proyecto →</a>
          </article>
          <article className="proyecto-card">
            <div className="proyecto-fecha">Enero 2026</div>
            <h3>Tienda EcoVida</h3>
            <p>Catálogo online de productos naturales con integración de WhatsApp para pedidos.</p>
            <a href="#" className="proyecto-link">Ver proyecto →</a>
          </article>
        </div>
      </section>

      <section id="contacto">
        <h2>Háblanos</h2>
        <p>
          Si tienes un proyecto en mente o solo quieres saber más,
          escríbenos y te respondemos en menos de 24 h.
        </p>
        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=surbytedigitalcontact%40gmail.com" className="btn" target="_blank" rel="noopener noreferrer">surbytedigitalcontact@gmail.com</a>
      </section>

      <footer>
        <p>&copy; {new Date().getFullYear()} Surbyte — tres amigos, una web.</p>
      </footer>
    </>
  )
}

export default App
