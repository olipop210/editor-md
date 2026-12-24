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

    return (
        <main className="editorMain">
            {
                (viewMode == ViewMode.RAW || viewMode == ViewMode.SPLIT) ? <RawEditor /> : null
            }
            {
                (viewMode == ViewMode.RESULT || viewMode == ViewMode.SPLIT) ? <ResultView /> : null
            }
        </main>
    )
}

export default Editor