import { useState } from 'react'
import './App.css'
import Editor from './Editor'
import Header from './Header'
import Tooltip from './Tooltip'

export enum ViewMode {
  RAW,
  RESULT,
  SPLIT
}

function App() {

  const [currentFileContent, setCurrentFileContent] = useState<string>("")

  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.SPLIT)

  return (
    <main style={{ display: 'flex', flexDirection: 'column', width: "100vw", height: '100vh' }}>
      <Header />
      <Tooltip viewMode={viewMode} setViewMode={setViewMode} />
      <Editor viewMode={viewMode} currentFileContent={currentFileContent} setCurrentFileContent={setCurrentFileContent} />
    </main>
  )
}

export default App
