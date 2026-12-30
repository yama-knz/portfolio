import './App.css'
import Apresentacao from './components/Apresentacao'
import Projetos from './components/Projetos'
import Sobre from './components/Sobre'
import Habilidades from './components/Habilidades'
import Contato from './components/Contato'
import Header from './components/Header'


function App() {
  return (
    <main>
      <Header />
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