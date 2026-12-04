import "./home.css";
import image1 from "../../assets/img1.jpg";

function Home(){
    return(
        <section className="home">
            <div className="left">
                <h2 className="mobilelogo">Diogo F.Cirigliano</h2>
                <p>
                    <span className="desktop-text">// INDEPENDENT WEB DEVELOPER . ITALY - WORLDWIDE</span>
                    <span className="mobile-text">// INDEPENDENT WEB DEVELOPER . ITALY</span>
                </p>
                <h1>
                    <span className="desktop-text">I turn ideas into digital experiences. <br /> Built with purpose.</span>
                    <span className="mobile-text">I turn ideas into digital experiences.</span>
                    
                </h1>
                <p>
                    <span className="desktop-text">I design and develop digital experiences focused on usability, simplicity and purpose.</span>
                    <span className="mobile-text">usability, simplicity and purpose.</span>                 
                </p>
                <button>Explore my work</button>
            </div>
                <div className="showcase">
                    <div className="window window-back"><img src={image1} alt="imagem" /></div>
                    <div className="window window-front"><img src={image1} alt="imagem" /></div>
                </div>
        </section>
    );
}
export default Home;