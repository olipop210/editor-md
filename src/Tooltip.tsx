import { useEffect, type Dispatch, type SetStateAction } from "react"
import { ViewMode, type file } from "./App"
//import type {ViewMode as ViewModeType} from './App'
import left from './assets/splits/inset.filled.leadinghalf.rectangle.png'
import right from './assets/splits/inset.filled.righthalf.rectangle.png'
import both from './assets/splits/inset.filled.rectangle.png'
import { Download, Plus } from "lucide-react"
import { Trash } from "lucide-react"
import './tooltip.css'
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Tooltip as Info, TooltipContent, TooltipTrigger } from "./components/ui/tooltip"

const Tooltip = ({ viewMode, setViewMode, filesList, setCurrentFileContent, setFilesList, setCurrentFileIndex, currentFileIndex }: { viewMode: ViewMode, setViewMode: Dispatch<SetStateAction<ViewMode>>, filesList: file[], setCurrentFileContent: Dispatch<SetStateAction<string>>, setFilesList: Dispatch<SetStateAction<file[]>>, setCurrentFileIndex: Dispatch<SetStateAction<number>>, currentFileIndex: number }) => {

    useEffect(() => {
        setCurrentFileContent(filesList[0].content)
    }, [])

    console.log(currentFileIndex)

    const handleNewFile = () => {
        setFilesList([...filesList, { name: "New file " + (filesList.length + 1), content: "" }])
        setCurrentFileIndex(filesList.length)
    }

    return <div className="tooltip">

        <section className="files">
            {filesList.map((file, index) =>
                <ButtonGroup>
                    <Button onClick={() => setCurrentFileIndex(index)}>{file.name}</Button>
                    <Button>
                        <Info>
                            <TooltipTrigger><Download /></TooltipTrigger>
                            <TooltipContent side="bottom">Download file</TooltipContent>
                        </Info>
                    </Button>
                    <Button variant={'destructive'}>
                        <Info>
                            <TooltipTrigger><Trash /></TooltipTrigger>
                            <TooltipContent side="bottom">Delete file</TooltipContent>
                        </Info>
                    </Button>
                </ButtonGroup>
            )}
            <Button onClick={handleNewFile} size={"lg"}>New file<Plus /></Button>
        </section>

        <section className="window">
            <p>Window alignment:</p>

            <button onClick={() => { setViewMode(ViewMode.RAW) }} disabled={viewMode == ViewMode.RAW}>
                <img src={left} alt="" />
            </button>
            <button onClick={() => { setViewMode(ViewMode.SPLIT) }} disabled={viewMode == ViewMode.SPLIT}>
                <img src={both} alt="" />
            </button>
            <button onClick={() => { setViewMode(ViewMode.RESULT) }} disabled={viewMode == ViewMode.RESULT}>
                <img src={right} alt="" />
            </button>
        </section>


    </div>
}

export default Tooltip