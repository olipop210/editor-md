import './App.css'
import Editor from './Editor'
import Header from './Header'

function App() {



  return (
    <main style={{ display: 'flex', flexDirection: 'column', width: "100vw", height: '100vh' }}>
      <Header />
      <Editor />
    </main>
  )
}

export default App
