    import "../work/work.css";
    import { Marquee } from "@/components/ui/marquee"
    function work(){
        return(
            <section className="work">
                <div className="headerwork">
                    <Marquee 
                    pauseOnHover
                    reverse
                    repeat={7}
                    className="[--duration:5s] [--gap:1rem]"
                    >
                        <span>BUILD</span>
                        <span>EXPLORE</span>
                        <span>CREATE</span>
                        <span>IMPROVE</span>
                    </Marquee>
                </div>
            </section>
        );
    }
    export default work;