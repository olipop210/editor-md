import type { Dispatch, SetStateAction } from 'react'
import './rawEditor.css'

const RawEditor = ({ content, contentSetter }: { content: string, contentSetter: Dispatch<SetStateAction<string>> }) => {
    return (
        <section className='rawEditor'>
            <textarea value={content} onChange={(e) => { contentSetter(e.target.value) }} name="" id="">

            </textarea>
        </section>
    )
}

export default RawEditor