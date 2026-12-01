import { Navbar } from "../../components/Navbar/Navbar";
import "./About.css";
export function About() {
  return (
    <div className="About-page">
      <Navbar />
      <div className="About-body">
        <section className="About-Head">
          <h1>
            ABOUT <span>ME</span>
          </h1>
        </section>
        <section className="About-wrap">
          <div className="About-container">
            <div className="About-me">
              <h1 className="my-heading"><span>D</span>riven, Creative <span>& </span>Passionate <span>D</span>eveloper</h1>
              <p>
                I'm a Computer Science graduate passionate about building modern
                web applications and creating meaningful digital experiences. I
                enjoy solving problems, exploring new technologies, and
                transforming ideas into functional, user-friendly solutions.
              </p>
              <div className="services">
                <h2>What i do</h2>
                <div className="my-services">
                    <p> <i className="fa-solid fa-circle-check icon" style={{color: "rgb(16, 137, 143)"}}></i>Develop responsive and interactive web interfaces using React.js</p>
                    <p>{""}{""}<i className="fa-solid fa-circle-check icon" style={{color: "rgb(16, 137, 143)"}}></i>Build modern web applications with HTML, CSS and JavaScript</p>
                    <p><i className="fa-solid fa-circle-check icon" style={{color: "rgb(16, 137, 143)"}}></i>Develop backend applications and APIs using Node.js and Express.js</p>
                    <p><i className="fa-solid fa-circle-check icon" style={{color: "rgb(16, 137, 143)"}}></i>Work with databases and integrate frontend and backend services</p>
                    <p><i className="fa-solid fa-circle-check icon" style={{color: "rgb(16, 137, 143)"}}></i>Focus on clean code, usability and responsive design</p>
                    <p><i className="fa-solid fa-circle-check icon" style={{color: "rgb(16, 137, 143)"}}></i>Continuously learn and improve my development skills</p>
                </div>
              </div>
              
            </div>

            <div className="Education">
              <div>
                <h1 className="my-education">
                  EDUCA<span>TION</span>
                </h1>
                
              </div>
              <div className="university">
                <p>LAGOS STATE UNIVERSITY, (OJO)</p>
                <p>july 2022 - oct 2025</p>
              </div>
              <div className="degree">
                <p>B.Sc</p>
                <p>Computer Science</p>
              </div>
            </div>
          </div>
          <footer className="footer-A">
                <p>Designed and developed by <span>Aminu Abdulrasheed</span></p>
            </footer>
        </section>
        
      </div>
      
    </div>
  );
}
