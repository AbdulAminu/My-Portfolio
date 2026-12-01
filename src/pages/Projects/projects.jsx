import { Navbar } from "../../components/Navbar/Navbar"
import { Link } from "react-router-dom"
import "./projects.css"
export function Project(){
    return(
        <div className="Project-body">
          <Navbar/>
           <div className="project-head">
                MY <span>PROJECTS</span>
            </div>
          <div className="Project-section">
           
              <section className="projectA-container">
                   <Link to="https://task-cortex.vercel.app/" className="project-A">
                    <div className="project-heading">
                        TaskCortex
                    </div>
                    <div>
                        TaskCortex is a user-friendly web application that helps users create, organise, and manage their daily tasks while improving productivity and staying on top of their responsibilities.
                    </div>
                    <div className="icon-container">
                        <i className="fa-solid fa-link fa-2xl" style={{color: "rgb(16, 137, 143)"}}></i>
                    </div>
                   </Link>
              </section>
              <section className="projectB-container">
                   <Link to="https://primal-theta.vercel.app/   " className="project-B">
                    <div className="project-heading">
                        Primal Wall<span>papers</span>
                    </div>
                    <div>
                        Primal Wallppapers is a user-friendly web application that allows users to discorver and download cool wallpapers for their mobile devices
                    </div>
                    <div className="icon-container">
                        <i className="fa-solid fa-link fa-2xl" style={{color: "rgb(16, 137, 143)"}}></i>
                    </div>
                   </Link>
              </section>
          </div>
          <footer className="footer-C">
                <p>Designed and developed by <span>Aminu Abdulrasheed</span></p>
            </footer>
        </div>
    )
}