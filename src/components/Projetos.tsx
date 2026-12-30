import './Projetos.css'

interface Projeto {
  nome: string
  categoria: string
  descricao: string
  tecnologias: string[]
  detalhes: string
}

const projetos: Projeto[] = [
  {
    nome: 'Blog Pessoal API',
    categoria: 'Backend',
    descricao:
      'API REST para gerenciamento de usuários, temas e publicações.',
    tecnologias: [
      'Java', 'Spring Boot', 'JWT', 'PostgreSQL', 'Docker'
    ],
    detalhes:
      'Implementei autenticação e autorização com Spring Security e JWT, persistência com JPA, testes automatizados com JUnit 5 e documentação com Swagger.',
  },
  {
    nome: 'NutriGo',
    categoria: 'Backend & QA',
    descricao:
      'Plataforma de delivery voltada à alimentação saudável.',
    tecnologias: [
      'Java', 'Spring Boot', 'PostgreSQL', 'Insomnia'
    ],
    detalhes:
      'Participei da validação dos endpoints da API, realizando testes funcionais e colaborando com a equipe na identificação de problemas.',
  },
  {
    nome: 'Rachou',
    categoria: 'Frontend',
    descricao:
      'Plataforma de caronas compartilhadas entre usuários.',
    tecnologias: [
      'React', 'TypeScript', 'Vite', 'Bootstrap'
    ],
    detalhes:
      'Participei do desenvolvimento da interface responsiva, integração com a API REST e testes funcionais da aplicação.',
  },
]

function Projetos() {
  return (
    <section className="projetos" id="projetos">
      <span className="projetos-label">
        PORTFÓLIO
      </span>

      <h2>Projetos em destaque</h2>

      <div className="projetos-grid">
        {projetos.map((projeto) => (
          <article
            className="projeto-card"
            key={projeto.nome}
          >
            <span className="categoria">
              {projeto.categoria}
            </span>

            <h3>{projeto.nome}</h3>

            <p>{projeto.descricao}</p>

            <div className="tecnologias">
              {projeto.tecnologias.map((tecnologia) => (
                <span key={tecnologia}>
                  {tecnologia}
                </span>
              ))}
            </div>

            <details>
              <summary>Ver detalhes</summary>
              <p>{projeto.detalhes}</p>
            </details>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projetos