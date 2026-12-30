import './Apresentacao.css'

function Apresentacao() {
    return (
        <section className="apresentacao">
            <div className="apresentacao-conteudo">
                <h1>
                    Igor Kenzo <span>Yamamoto</span>
                </h1>

                <h2>Desenvolvedor Backend Java</h2>

                <span className="localizacao">
                    São Paulo, Brasil
                </span>

                <p>
                    Desenvolvo APIs REST com Java e Spring Boot,
                    integrando bancos de dados relacionais,
                    autenticação e testes automatizados.
                    Também construo interfaces web com React
                    e TypeScript.
                </p>

                <div className="botoes">
                    <a href="#projetos" className="botao-principal">
                        Ver projetos
                    </a>

                    <a
                        href="https://github.com/yama-knz"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="botao-secundario"
                    >
                        GitHub
                    </a>

                    <a
                        href="https://linkedin.com/in/yamakenzodev/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="botao-secundario"
                    >
                        LinkedIn
                    </a>
                </div>
            </div>

            <img
                src="/kenzo-avatar.gif"
                alt="Kenzo programando"
                className="avatar"
            />
        </section>
    )
}

export default Apresentacao