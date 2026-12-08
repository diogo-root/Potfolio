    import "../work/work.css";
    import { Marquee } from "@/components/ui/marquee";
    import image from "../../assets/img1.jpg";

    function work(){
        return(
            <section className="work">
                <div className="headerwork">
                    <Marquee 
                    pauseOnHover
                    reverse
                    repeat={7}
                    className="[--duration:10s] [--gap:1rem]"
                    >
                        <span>- BUILD -</span>
                        <span>- EXPLORE -</span>
                        <span>- CREATE -</span>
                        <span>- IMPROVE -</span>
                    </Marquee>
                </div>
                <div className="PrincipalContent">
                    <div className="PrincipalContentLeft">
                        <div className="LeftContentHeader">
                            <div className="LeftContentHeaderLeft">
                                <p>-- 01 SELECTED WORK</p>
                                <h1>Thinks I've built.</h1>
                            </div>
                            <p>INDEX 2025-2026 <br /> 3 Entries</p>
                        </div>
                        <div className="imgContainer">
                            <img src = {image} alt="Image QIVREN TASKS" />
                        </div>
                    </div>
                    <div className="PrincipalContentRight">
                        <p>01 / QIVREN TASKS . IN DEVLOPMENT</p>
                        <h1>A simpler way to turn intentions into actions.</h1>
                        <p>short description.</p>
                        <p>REACT - JAVASCRIPT - CSS - VITE</p>
                        <button>EXPLORE CASE STUDY {">"}</button>
                    </div>
                </div>
            </section>
        );
    }
    export default work;