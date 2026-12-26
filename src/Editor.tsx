import { useState, type Dispatch, type SetStateAction } from "react"
import RawEditor from "./RawEditor"
import ResultView from "./ResultView"
import './editor.css'
import { ViewMode } from "./App"

const Editor = ({ currentFileContent, setCurrentFileContent, viewMode }: { currentFileContent: string, viewMode: ViewMode, setCurrentFileContent: Dispatch<SetStateAction<string>> }) => {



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