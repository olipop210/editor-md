import { Marked } from '@ts-stack/markdown';

const parseContent = (content: string) => {
    const elements = Marked.parse(content, {
        breaks: true,
    })
    console.log(elements)
    const parser = new DOMParser();
    const doc = parser.parseFromString(elements, "text/html")
    doc.body.setAttribute("class", "resultViewBody")
    return <div ref={ref => {
        if (ref) {
            ref.innerHTML = "";
            ref.appendChild(elements.length > 0 ? doc.body : document.createElement("div"))
        }

    }}></div>
}

export { parseContent }