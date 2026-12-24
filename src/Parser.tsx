const analyzeStyling = (shiftedArray: string[]) => {
    //TODO
    // const italicStarts = []
    // const italicEnds = []
    // shiftedArray.forEach((word, i) => {
    //     if (word.startsWith("_")) {
    //         italicStarts.push(i)
    //     }
    //     if (word.endsWith("_")) {
    //         italicEnds.push(i)
    //     }
    // })
    // if (italicStarts.length != italicEnds.length) {
    //     console.log("błąd stylowania italics")
    // }
}

const parseContent = (content: string) => {
    const results: React.JSX.Element[] = []
    const lines = content.split('\n')
    lines.forEach(line => {
        const trimmed = line.trim();
        const splitted = trimmed.split(" ")
        const first = splitted[0];
        if (first == "#") {
            splitted.shift()
            results.push(<h1>{splitted.join(" ") + '\n'}</h1>)
        }
        else if (first == "##") {
            splitted.shift()
            results.push(<h2>{splitted.join(" ") + '\n'}</h2>)
        }
        else if (first == "###") {
            splitted.shift()
            results.push(<h3>{splitted.join(" ") + '\n'}</h3>)
        }
        else {
            results.push(<span>{line}</span>)
        }
    })
    return results
}

export { parseContent }