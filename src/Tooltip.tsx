import type { Dispatch, SetStateAction } from "react"
import { ViewMode } from "./App"

const Tooltip = ({ viewMode, setViewMode }: { viewMode: ViewMode, setViewMode: Dispatch<SetStateAction<ViewMode>> }) => {
    return <div>
        <button onClick={() => { setViewMode(ViewMode.RAW) }} disabled={viewMode == ViewMode.RAW}>RAW</button>
        <button onClick={() => { setViewMode(ViewMode.SPLIT) }} disabled={viewMode == ViewMode.SPLIT}>SPLIT</button>
        <button onClick={() => { setViewMode(ViewMode.RESULT) }} disabled={viewMode == ViewMode.RESULT}>RESULT</button>
    </div>
}

export default Tooltip