import { Navbar } from "../../components/Navbar/Navbar";
import "./Skills.css";
import image from "../../assets/image.png";
import MongoDB from "../../assets/MongoDB.png";
export function Skills() {
  return (
    <div className="skills-body">
      <Navbar />
      <section className="Skills-title-container">
        <h1 className="skill-heading">
          PROFESSIONAL <span>SKILLS</span>
        </h1>
      </section>

      <section className="skills-container">
        <div className="Skills">
          <div className="skill-A">
            <div>
              <i
                className="fa-brands fa-html5 fa-2xl"
                style={{ color: "rgb(16, 137, 143)" }}
              ></i>
            </div>
            <div>
              <p>HTML5</p>
            </div>
          </div>
          <section className="skillB-container">
            <div className="skill-B">
              <div>
                <i
                  className="fa-brands fa-css fa-2xl"
                  style={{ color: "rgb(16, 137, 143)" }}
                ></i>
              </div>
              <div>
                <p>CSS</p>
              </div>
            </div>
          </section>
          <section className="skillC-container">
            <div className="skill-C">
              <div>
                <i
                  className="fa-brands fa-js fa-2xl"
                  style={{ color: "rgb(16, 137, 143)" }}
                ></i>
              </div>
              <div>
                <p>javaScript</p>
              </div>
            </div>
          </section>
          <section className="skillD-container">
            <div className="skill-D">
              <div>
                <i
                  className="fa-brands fa-react fa-2xl"
                  style={{ color: "rgb(16, 137, 143)" }}
                ></i>
              </div>
              <div>
                <p>React</p>
              </div>
            </div>
          </section>
          <section className="skillE-container">
            <div className="skill-E">
              <div>
                <i
                  className="fa-brands fa-node fa-2xl"
                  style={{ color: "rgb(16, 137, 143)" }}
                ></i>
              </div>
              <div>
                <p>Node.js</p>
              </div>
            </div>
          </section>
          <section className="skillF-container">
            <div className="skill-F">
              <div>
                <img src={image} className="skill-image" />
              </div>
              <div>
                <p>Express.js</p>
              </div>
            </div>
          </section>
          <section className="skillG-container">
            <div className="skill-G">
              <div>
                <img src={MongoDB} className="skill-image" />
              </div>
              <div>
                <p>MongoDB</p>
              </div>
            </div>
          </section>
        </div>
       
      </section>
       <footer className="footer-B">
                <p>Designed and developed by <span>Aminu Abdulrasheed</span></p>
            </footer>
    </div>
  );
}
