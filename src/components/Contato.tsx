import './Contato.css'

function Contato() {
    return (
        <section id="contato" className="contato">
            <h2>Contato</h2>

            <p>
                Tem uma oportunidade ou projeto em mente?
                Vamos conversar.
            </p>

            <div className="botoes">
                <a
                    href="mailto:igorkenzoyamamoto@gmail.com"
                    className="botao-principal"
                >
                    Entrar em contato
                </a>

                <a
                    href="/curriculo-igor-kenzo.pdf"
                    download
                    className="botao-secundario"
                >
                    Baixar currículo
                </a>
            </div>
        </section>
    )
}

export default Contato