import { useEffect, useState } from 'react'
import './Sobre.css'

function calcularIdade(dataAtual: Date): number {
  const formato = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  })

  const [mes, dia, ano] = formato
    .format(dataAtual)
    .split('/')
    .map(Number)

  let idade = ano - 2000

  if (mes < 5 || (mes === 5 && dia < 14)) {
    idade--
  }

  return idade
}

function Sobre() {
  const [idade, setIdade] = useState<number | null>(null)

  useEffect(() => {
    async function atualizarIdade() {
      try {
        const resposta = await fetch(window.location.pathname, {
          method: 'HEAD',
          cache: 'no-store',
        })

        const dataServidor = resposta.headers.get('Date')

        if (!resposta.ok || !dataServidor) return

        const dataAtual = new Date(dataServidor)

        if (!Number.isNaN(dataAtual.getTime())) {
          setIdade(calcularIdade(dataAtual))
        }
      } catch {
        setIdade(null)
      }
    }

    atualizarIdade()
  }, [])

  return (
    <section className="sobre" id="sobre">

      <div className="sobre-titulo">
        <span>MINHA TRAJETÓRIA</span>
        <h2>Sobre mim</h2>
        <img
          src="/igor-kenzo.png"
          alt="Igor Kenzo Yamamoto"
          className="sobre-foto"
        />
      </div>

      <div className="sobre-conteudo">

        <p>
          {idade !== null
            ? `Tenho ${idade} anos, sou`
            : 'Sou'} natural de São Paulo e formado em
          Análise e Desenvolvimento de Sistemas pela
          Universidade Cidade de São Paulo (UNICID).
          Também concluí o bootcamp Full Stack Java da
          Generation Brasil, onde desenvolvi aplicações
          web em equipe e consolidei meus conhecimentos
          em desenvolvimento de software.
        </p>

        <p>
          Minha experiência profissional inclui montagem
          e manutenção de computadores, suporte técnico
          e instalação de armários inteligentes. Essas
          experiências me ensinaram a investigar problemas,
          identificar suas causas e encontrar soluções práticas.
        </p>

        <p>
          Vivi cerca de dez anos no Japão, onde aprendi
          o idioma e tive contato com uma cultura diferente.
          Anos depois, já no Brasil, trabalhei como agente
          de atendimento bilíngue, atendendo clientes no
          Japão em português e japonês.
        </p>

        <p>
          Atualmente, concentro meus estudos e projetos
          no desenvolvimento backend com Java e Spring Boot,
          com o objetivo de construir uma carreira
          internacional na área de tecnologia.
        </p>

      </div>

    </section>
  )
}

export default Sobre