import { parseContent } from './Parser'
import './resultView.css'

const ResultView = ({ content }: { content: string }) => {
    return (
        <section className='resultView'>
            <div>{parseContent(content)}</div>
        </section>
    )
}

export default ResultView