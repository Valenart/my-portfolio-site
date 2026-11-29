/*IMPORT IMAGES AND COMPONENTS*/
import Navbar from "./HomeComponents/Navbar/Navbar";
import Introduction from './HomeComponents/Introduction/introduction';
import Perfil from './HomeComponents/Perfil/perfil';
import Skills from './HomeComponents/Skills/Skills.js';
import Networking from "./HomeComponents/Networking/networking";
import Footer from "./HomeComponents/Footer/footer";
import SkillsResponsive from '../ResponsiveElements/skillsReponsive'

/*IMPORT CSS*/
import './homePage.css';


function Home() {

    /*************************************************/

    return (
        <main id="home">
            <Navbar/>
            <Introduction/>
            <Perfil/>
            <h1 id="titleCards-skillsResponsive">As habilidades que moldam meu trabalho</h1>
            <SkillsResponsive/>
            <Skills/>
            <Networking/>
            <Footer/>
        </main>
    )
}

export default Home;
