import { Navbar } from "../../components/Navbar/Navbar"
import "./Dashboard.css"
import mypic from "../../assets/mypic.jpeg"
export function Dashboard(){
    return(
        <div className="Dashboard-container"> 
         <Navbar/>
          <hr></hr>
         <section className="Body">
            <div className="Body-elements">
               <section className="article">
                <div className="article-head">
                    <p>Hello, i'm</p> 
                    <h1><span>A</span>minu <span>A</span>bdulrasheed</h1>
                </div>
                <div className="article-body">
                A Computer Science graduate and full-stack web developer who builds responsive React front ends and Node.js/Express back ends with MongoDB. Experienced in user authentication, deployment on Vercel, and turning ideas into polished, mobile-friendly apps. Strong communicator with hands-on client support experience.
                </div>
                 <div className="btn-container">
                <button className="btn">Download Resume</button>
               </div>
               <div className="icons-container">
                <i className="fa-brands fa-linkedin fa-lg fa-fade" style={{color: "rgb(16, 137, 143)"}}></i>
                <i className="fa-brands fa-github fa-lg fa-fade" style={{color: "rgb(16, 137, 143)"}}></i>
                <i className="fa-solid fa-envelope fa-lg fa-fade" style={{color: "rgb(16, 137, 143)"}}></i>
               </div>
               </section>
               <section className="image-container">
                <img src={mypic} className="image"/>
               </section>
              
            </div>
             <footer className="footer">
                <p className="footer-text">Designed and developed by <span>Aminu Abdulrasheed</span></p>
            </footer>
         </section>
        
        </div>
    )
}