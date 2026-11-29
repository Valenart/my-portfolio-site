import './Projects.css';
import { useEffect, useState } from "react";
import { getGithubLanguages } from "./github";

import { IoLogoGithub } from "react-icons/io5";
import { MdArrowOutward } from "react-icons/md";

import RichardPhoto from "../../../../../Assets/Images/PerfilENetworking/RichardPhotoPerfil.jpg"
import Portfolio from "../../../../../Assets/Images/Projects/my-portfolio-site.png";
import Jokempo from "../../../../../Assets/Images/Projects/Jokempo2.jpg"
import Mith from "../../../../../Assets/Images/Projects/Mith.jpg"
import README from "../../../../../Assets/Images/Projects/README.jpg"

export default function Projects() {

    const arrayLinks = [
        'https://github.com/Valenart/Valenart',
        'https://lnkd.in/dUTvGfYa',
        'https://github.com/Valenart/jokenpo',
        'https://github.com/Valenart/my-portfolio-site'
    ];

    const handleOpenWindow2 = (numlink) => {
        window.open(`${arrayLinks[numlink]}`, "_blank");
    };

    const handleOpenWindow = () => {
        window.open("https://github.com/Valenart", "_blank");
    }

    const getEstilos = (porcentagem) => {

        return {
            width: `${porcentagem}%`,
            height: '8px',
            backgroundColor: '#08274d',
            marginBottom: '5px',
        };
    };

    const [porcentagens, setPorcentagens] = useState({});
    const [carregando, setCarregando] = useState(true);
    const [erroApi, setErroApi] = useState('');



    const [tentativa, setTentativa] = useState(0);

    useEffect(() => {
        let ativo = true;
        setCarregando(true);
        setErroApi('');
        getGithubLanguages()
            .then(resultado => {
                if (ativo) setPorcentagens(resultado);
            })
            .catch(erro => {
                if (!ativo) return;
                const status = erro.response?.status;
                setErroApi(status === 403 || status === 429
                    ? 'O GitHub limitou as consultas. Aguarde antes de tentar novamente.'
                    : 'Falha ao carregar as linguagens do GitHub. Verifique sua conexão e tente novamente.');
            })
            .finally(() => {
                if (ativo) setCarregando(false);
            });
        return () => { ativo = false; };
    }, [tentativa]);

    return (
        <section id="main-projects">
            <div id="divPerfilGithub-projects">

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <img src={RichardPhoto} id="photoPerfilGithub-projects" alt="PhotoRichard"></img>

                    <h1 style={{ marginBlock: '10px', fontSize: '20px' }}> Richard Valentim da Silva</h1>
                    <p style={{ marginBottom: '10px', color: '#D9D9D9' }}>Valenart · He/Him</p>

                    <button id="buttonGitHubFollow-projects" onClick={handleOpenWindow}
                        style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <IoLogoGithub fontSize="20px" style={{ marginInline: '5px' }} />Follow
                    </button>

                    <h1 style={{ fontWeight: '700', marginTop: '20px' }} id="mainTextPerfilGitHub">· Estatísticas de Linguagens ·</h1>
                    <h1 style={{ fontWeight: '700', marginTop: '20px' }} id="altTextPerfilGitHub">· Conheça meus Projetos ·</h1>

                </div>

                <div>
                    <h3 style={{ fontWeight: '500', fontSize: '14px', color: '#D9D9D9', textAlign: "center" }} id="mainTextPerfilGitHub">Porcentagem
                        das 5 Linguagens que mais uso em meu GitHub:</h3>
                    <h3 style={{ fontWeight: '500', fontSize: '14px', color: '#D9D9D9', textAlign: "center" }} id="altTextPerfilGitHub">Conheça
                        alguns Projetos que estão no GitHub</h3>
                    <ul id="listLanguagesAPI-projects">
                        {carregando && <li role="status">Carregando linguagens do GitHub...</li>}
                        {erroApi && <li role="alert">
                            {erroApi}
                            <button className="github-retry" onClick={() => setTentativa(valor => valor + 1)}>
                                Tentar novamente
                            </button>
                        </li>}
                        {!carregando && !erroApi && Object.keys(porcentagens).length === 0 && (
                            <li>Nenhuma linguagem encontrada nos repositórios públicos.</li>
                        )}
                        {Object.entries(porcentagens).map(([lingua, porcentagem]) => (
                            <li key={lingua}>
                                <p><strong>{lingua}</strong> - {porcentagem}%</p>
                                <div style={getEstilos(porcentagem)}></div>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>

            <div id="divRepGithub-projects">

                <div className="repsGithub-projects">
                    <div className="textRepsGithub-projects">
                        <a href='https://github.com/Valenart/Valenart' target="_blank"
                            rel="noopener noreferrer">Valenart <MdArrowOutward style={{ marginInline: '5px' }} /> </a>
                        <p>Meu README</p>
                    </div>

                    <img alt="Readme Mini" src={README} onClick={() => handleOpenWindow2(0)}></img>
                </div>

                <div className="repsGithub-projects">
                    <div className="textRepsGithub-projects">
                        <a href='https://github.com/Valenart/my-portfolio-site' target="_blank"
                            rel="noopener noreferrer">my-portfolio-site <MdArrowOutward style={{ marginInline: '5px' }} /></a>
                        <p>Meu site portfólio</p>
                    </div>

                    <img alt="Portfolio Mini" src={Portfolio} onClick={() => handleOpenWindow2(3)}></img>
                </div>

                <div className="repsGithub-projects">
                    <div className="textRepsGithub-projects">
                        <a href='https://github.com/Valenart/Mith-Influencers' target="_blank"
                            rel="noopener noreferrer">Mith-Influencers <MdArrowOutward style={{ marginInline: '5px' }} /></a>
                        <p>Sites dos influencers da Mith</p>
                    </div>

                    <img alt="Mith Mini" src={Mith} onClick={() => handleOpenWindow2(1)}></img>
                </div>

                <div className="repsGithub-projects">
                    <div className="textRepsGithub-projects">
                        <a href='https://github.com/Valenart/jokenpo' target="_blank"
                            rel="noopener noreferrer">jokenpo <MdArrowOutward style={{ marginInline: '5px' }} /></a>
                        <p>Meu projeto da Faculdade: Jogo Jokempô usando cliente/servidor!</p>
                    </div>

                    <img alt="Jokempo Mini" src={Jokempo} onClick={() => handleOpenWindow2(2)}></img>
                </div>

            </div>
        </section>
    )
}
