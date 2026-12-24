import { useState } from "react"
import RawEditor from "./RawEditor"
import ResultView from "./ResultView"
import './editor.css'

enum ViewMode {
    RAW,
    RESULT,
    SPLIT
}

const Editor = () => {

    const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.SPLIT)

    const [currentFileContent, setCurrentFileContent] = useState<string>("")

    return (
        <main className="editorMain">
            {
                (viewMode == ViewMode.RAW || viewMode == ViewMode.SPLIT) ? <RawEditor content={currentFileContent} contentSetter={setCurrentFileContent} /> : null
            }
            {
                (viewMode == ViewMode.RESULT || viewMode == ViewMode.SPLIT) ? <ResultView content={currentFileContent} /> : null
            }
        </main>
    )
}

export default Editor