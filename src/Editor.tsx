import { useEffect, useState, type Dispatch, type SetStateAction } from "react"
import RawEditor from "./RawEditor"
import ResultView from "./ResultView"
import './editor.css'
import { ViewMode, type file } from "./App"

const Editor = ({ currentFileContent, setCurrentFileContent, viewMode, filesList, currentFileIndex, setFilesList }: { currentFileContent: string, viewMode: ViewMode, setCurrentFileContent: Dispatch<SetStateAction<string>>, filesList: file[], currentFileIndex: number, setFilesList: Dispatch<SetStateAction<file[]>> }) => {

    useEffect(() => {
        setCurrentFileContent(filesList[currentFileIndex].content)
    }, [currentFileIndex])

    useEffect(() => {
        const newFiles = [...filesList];
        newFiles[currentFileIndex].content = currentFileContent;
        setFilesList(newFiles)
    }, [currentFileContent])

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