import "./App.css";
import emailjs from "@emailjs/browser";
import Avocado from "./assets/Avocado";
import Banana from "./assets/Banana";
import Card from "./components/Card";
import Apple from "./assets/Apple";
import Header from "./components/Header";
import Facebook from "./assets/Facebook";
import Instagram from "./assets/Instagram";
import CardService from "./components/CardService";
import MedicineSymbol from "./assets/MedicineSymbol";
import Fitness from "./assets/Fitness";
import Health from "./assets/Health";
import Label from "./components/Labels";
import PlaceItem from "./components/PlaceItem";
import WhatsApp from "./assets/Whatsapp";
import { useRef } from "react";
function App() {
  const currentYear = new Date().getFullYear();
  const startYear = new Date(2016, 11, 10).getFullYear();
  const form = useRef(); //Se crea una referencia del formulario para poder acceder al elemento form de HTML
  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        import.meta.env.EMAILJS_SERVICE_ID,
        import.meta.env.EMAILJS_TEMPLATE_ID,
        form.current, //accedemos al formulario mediante current
        {
          publicKey: import.meta.env.EMAILJS_PUBLIC_KEY,
        },
      )
      .then(() => {
        alert("Mensaje enviado correctamente");
        form.current.reset(); // limpiamos los campos del formulario
      })
      .catch((error) => {
        console.error(error);
        alert("El mensaje no pudo ser enviado");
      });
  };
  return (
    <>
      <Header />
      <main>
        <section className="hero-section">
          <div className="cards-left">
            <Card
              Icon={Avocado}
              bg_color={"#97974e"}
              card_title={"Tips de alimentacion"}
              type_card={"tips"}
              content={"Dormir 8 horas, comer proteinas, hacer ejercicio"}
            />

            <Card
              Icon={Banana}
              bg_color={"#f4e80a"}
              content={"Solo tu puedes cumplir tus objetivos"}
              card_title={"Disciplina"}
              type_card={"phrase"}
            />

            <Card
              Icon={Apple}
              bg_color={"#ff2828"}
              content={"Solo tu puedes cuidar tu cuerpo"}
              card_title={"Salud"}
              type_card={"phrase"}
            />
          </div>
          <div className="hero-main-content">
            <img
              src="../public/Imagen_Nellya.png"
              alt="Imagen de nutricionista"
              loading="lazy"
              title="Nutricionista"
              height={400}
              width={400}
            />
            <p>
              Planes de alimentacion ligeros personalizados, sin dietas extremas
              ni culpa. <br />
              <span>Habitos reales que se adaptan a tu vida</span>
            </p>
            <div className="action-buttons">
              <a className="action-button" href="#escribir">
                Hacer una consulta
              </a>
              <a id="work" className="action-button" href="#trabajo">
                Donde trabajo
              </a>
            </div>
          </div>
          <div className="cards-right">
            <Card
              Icon={Facebook}
              bg_color={"#1877F2"}
              card_title={"Sigueme en Facebook"}
              type_card={"media"}
              social_link={"#"}
              content={"Anellya Talavera"}
            />
            <Card
              Icon={Instagram}
              bg_color={"#C13584"}
              card_title={"Sigueme en Instagram"}
              content={"Anellya Talavera"}
              type_card={"media"}
              social_link={"#"}
            />
          </div>
        </section>

        <section id="servicios" className="service-section">
          <div className="header-service-section">
            <h3 className="service-section-title">Servicios</h3>
            <h2 className="service-section-subtitle">
              Acompañamiento a tu medida
            </h2>
            <p className="service-section-description">
              Cada cuerpo es distinto. Trabajamos juntos a partir de tus
              objetivos, tu rutina y lo que te gusta comer.
            </p>
          </div>
          <div className="cards">
            <CardService
              Icon={MedicineSymbol}
              title={"Nutricion clinica"}
              description={
                "Manejo de diabetes, colesterol, hipertensión y salud digestiva con base en evidencia."
              }
            />
            <CardService
              Icon={Fitness}
              title={"Nutricion deportiva"}
              description={
                "Mejora tu rendimiento, recuperación y composición corporal con un plan estratégico."
              }
            />
            <CardService
              Icon={Health}
              title={"Habitos sostenibles"}
              description={
                "Reeducación alimentaria para una relación más tranquila y consciente con la comida."
              }
            />
          </div>
        </section>
        <section id="sobre-mi" className="about-me">
          <div className="phrase-container">
            <h2 className="about-me-title">
              "La mejor dieta es la que puedes <span>disfrutar</span> de tu
              vida"
            </h2>
          </div>
          <div className="about-me-description">
            <p className="about-me-description-text">
              Soy Maria Anellya, nutricionista con mas de{" "}
              {currentYear - startYear} años de experiencia ayudando a personas
              a sentirse mejor sin renunciar al placer de comer. <br /> <br />{" "}
              Mi enfoque combina ciencia, empatía y recetas simples. Nada de
              listas prohibidas: aprendemos a elegir.
            </p>
            <div className="about-me-labels">
              <Label label_title={"Lic en nutricion"} />
              <Label label_title={"Master en nutricion deportiva"} />
              <Label label_title={"Atencion online y presencial"} />
            </div>
          </div>
        </section>
        <section className="working-section" id="trabajo">
          <div className="working-section-header">
            <h3 className="working-section-title">Donde trabajo</h3>
            <h2 className="working-section-subtitle">
              Encuentrame cerca de ti
            </h2>
            <p className="working-section-description">
              Atiendo en estos espacios. Si no te queda cerca, también puedes
              escribirme y lo resolvemos en línea.
            </p>
          </div>
          <div className="places-container">
            <PlaceItem
              place_type={"Clinica"}
              place_name={"Clinica San Juan"}
              place_address={
                "Av. Reforma 245 piso, piso 3, consultorio 12, Br Juarez, Nicaragua"
              }
              place_schedule_day={"Lunes-Miercoles"}
              place_schedule_time={"9:00-10:00 am"}
              place_map_google={"#"}
              place_map_waze={"#"}
            />
            <PlaceItem
              place_type={"Clinica"}
              place_name={"Clinica San Juan"}
              place_address={
                "Av. Reforma 245 piso, piso 3, consultorio 12, Br Juarez, Nicaragua"
              }
              place_schedule_day={"Lunes-Miercoles"}
              place_schedule_time={"9:00-10:00 am"}
              place_map_google={"#"}
              place_map_waze={"#"}
            />
            <PlaceItem
              place_type={"Clinica"}
              place_name={"Clinica San Juan"}
              place_address={
                "Av. Reforma 245 piso, piso 3, consultorio 12, Br Juarez, Nicaragua"
              }
              place_schedule_day={"Lunes-Miercoles"}
              place_schedule_time={"9:00-10:00 am"}
              place_map_google={"#"}
              place_map_waze={"#"}
            />
            <PlaceItem
              place_type={"Clinica"}
              place_name={"Clinica San Juan"}
              place_address={
                "Av. Reforma 245 piso, piso 3, consultorio 12, Br Juarez, Nicaragua"
              }
              place_schedule_day={"Lunes-Miercoles"}
              place_schedule_time={"9:00-10:00 am"}
              place_map_google={"#"}
              place_map_waze={"#"}
            />
            <PlaceItem
              place_type={"Clinica"}
              place_name={"Clinica San Juan"}
              place_address={
                "Av. Reforma 245 piso, piso 3, consultorio 12, Br Juarez, Nicaragua"
              }
              place_schedule_day={"Lunes-Miercoles"}
              place_schedule_time={"9:00-10:00 am"}
              place_map_google={"#"}
              place_map_waze={"#"}
            />
          </div>
        </section>
        <section id="escribir" className="write-section">
          <div className="write-section-header">
            <div className="write-description">
              <h3 className="write-header-title">Consultas</h3>
              <h2 className="write-header-subtitle">
                ¿Tienes alguna duda? Escribeme
              </h2>
              <p className="write-description-text">
                Cuéntame qué necesitas y te respondo en menos de 24 horas. Si
                prefieres algo más rápido, mándame un mensaje por WhatsApp.
              </p>
              <a href="" className="write-description-button">
                <WhatsApp />
                Enviar WhatsApp
              </a>
              <img
                className="write-avatar"
                src="./public/Imagen_Nellya.png"
                alt="imagen de formulario"
                width={200}
                height={200}
              />
            </div>
          </div>
          {/**Enlazamos el formulario con la referenccia creada anteriormente */}
          <form ref={form} onSubmit={sendEmail} className="write-section-form">
            <label htmlFor="name">Nombre Completo</label>
            <input
              name="name"
              type="text"
              placeholder="Nombre y Apellido"
              required
            />
            <label htmlFor="email">Correo electronico</label>
            <input
              type="email"
              name="email"
              required
              placeholder="tu@correo.com"
            />
            <label htmlFor="phone">Telefono</label>
            <input type="tel" name="phone" placeholder="7766 5544" required />
            <label htmlFor="inquiry">Tu consulta</label>
            <textarea
              placeholder="Cuentame brevemente que te gustaria resolver"
              name="inquiry"
            ></textarea>
            <button type="submit" className="form-button">
              Enviar
            </button>
          </form>
        </section>
      </main>
      <footer>
        <div className="footer-copyright">
          <h4 className="copyright-text">
            ©2026 Maria Anellya <span className="circle"></span> Nutricionista
          </h4>
        </div>
        <div className="footer-links">
              <a href="mailto:nutstalavera@hmail.com">nutstalavera@gmail.com</a>
              <span className="circle">
              </span>
              <a href="#" target="_blank">Instagram @nutstalavera</a>
        </div>
      </footer>
    </>
  );
}

export default App;
