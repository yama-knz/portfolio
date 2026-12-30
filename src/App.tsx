import './App.css'
import Apresentacao from './components/Apresentacao'
import Projetos from './components/Projetos'
import Sobre from './components/Sobre'
import Habilidades from './components/Habilidades'
import Contato from './components/Contato'

function App() {
  return (
    <main>
      <div id="center">
        <Apresentacao />
      </div>

      <Projetos />
      <Sobre />
      <Habilidades />
      <Contato />
    </main>
  )
}

export default App