import { useState } from 'react'
import './App.css'
import Editor from './Editor'
import Header from './Header'
import Tooltip from './Tooltip'
import { TooltipProvider } from './components/ui/tooltip'

// eslint-disable-next-line react-refresh/only-export-components
// export enum ViewMode {
//   RAW,
//   RESULT,
//   SPLIT
// }

// eslint-disable-next-line react-refresh/only-export-components
export const ViewMode = {
  RAW: 1, RESULT: 2, SPLIT: 3
}

export type ViewMode = typeof ViewMode[keyof typeof ViewMode]

export type file = {
  name: string,
  content: string
}

function App() {

  const [currentFileContent, setCurrentFileContent] = useState<string>("")

  const [currentFileIndex, setCurrentFileIndex] = useState(0)

  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.SPLIT)

  const [filesList, setFilesList] = useState<file[]>([{ name: "New file 1", content: "# Welcome to editor.md" }])

  return (
    <TooltipProvider>
      <main className='bg-black text-gray-600' style={{ display: 'flex', flexDirection: 'column', width: "100vw", height: '100vh' }}>
        <Header />
        <Tooltip setCurrentFileIndex={setCurrentFileIndex} currentFileIndex={currentFileIndex} setFilesList={setFilesList} setCurrentFileContent={setCurrentFileContent} viewMode={viewMode} filesList={filesList} setViewMode={setViewMode} />
        <Editor viewMode={viewMode} setFilesList={setFilesList} currentFileContent={currentFileContent} filesList={filesList} currentFileIndex={currentFileIndex} setCurrentFileContent={setCurrentFileContent} />
      </main>
    </TooltipProvider>
  )
}

export default App
