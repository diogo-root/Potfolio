import Navbar from "../navbar/Navbar";
import "./header.css";
function Header(){
    return(
        <header>
            <div className="leftnavbar">
                <h1>Diogo F.Cirigliano</h1>
                <Navbar/>
            </div>
            <ul className="right-header-navbar">
                <li><a href="#">Inquiries: ciriglianodiogo@gmail.com</a></li>
                <li><a href="#">[Contact]</a></li>
            </ul>
        </header>            
    );
}
export default Header;    