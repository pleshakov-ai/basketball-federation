"use client"

import { useState, useEffect, useRef } from 'react'

interface WysiwygEditorProps {
  name: string
  defaultValue?: string
  onChange?: (value: string) => void
}

export function WysiwygEditor({ name, defaultValue = '', onChange }: WysiwygEditorProps) {
  const [htmlContent, setHtmlContent] = useState(defaultValue)
  const editorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (editorRef.current && defaultValue !== htmlContent) {
      editorRef.current.innerHTML = defaultValue
      setHtmlContent(defaultValue)
    }
  }, [defaultValue, htmlContent])

  const handleInput = () => {
    if (editorRef.current) {
      const html = editorRef.current.innerHTML
      setHtmlContent(html)
      onChange?.(html)
    }
  }

  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value)
    editorRef.current?.focus()
    handleInput()
  }

  const insertLink = () => {
    const url = prompt('Введіть URL посилання:')
    if (url) {
      execCommand('createLink', url)
    }
  }

  const insertImage = () => {
    const url = prompt('Введіть URL зображення:')
    if (url) {
      execCommand('insertImage', url)
    }
  }

  const insertTable = () => {
    const rows = prompt('Кількість рядків:', '3')
    const cols = prompt('Кількість стовпців:', '3')
    if (rows && cols) {
      let tableHTML = '<table border="1" style="border-collapse: collapse; width: 100%;">'
      for (let i = 0; i < parseInt(rows); i++) {
        tableHTML += '<tr>'
        for (let j = 0; j < parseInt(cols); j++) {
          tableHTML += '<td style="padding: 8px; border: 1px solid #ddd;">&nbsp;</td>'
        }
        tableHTML += '</tr>'
      }
      tableHTML += '</table>'
      execCommand('insertHTML', tableHTML)
    }
  }

  const insertCode = () => {
    const code = prompt('Введіть код:')
    if (code) {
      execCommand('insertHTML', `<pre style="background: #f4f4f4; padding: 10px; border-radius: 4px; font-family: monospace;"><code>${code}</code></pre>`)
    }
  }

  const insertQuote = () => {
    const quote = prompt('Введіть цитату:')
    if (quote) {
      execCommand('insertHTML', `<blockquote style="border-left: 4px solid #ccc; margin: 10px 0; padding-left: 15px; font-style: italic;">${quote}</blockquote>`)
    }
  }

  const isActive = (command: string, value?: string) => {
    if (value) {
      return document.queryCommandState(command) && document.queryCommandValue(command) === value
    }
    return document.queryCommandState(command)
  }

  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden bg-white">
      {/* Enhanced Toolbar */}
      <div className="bg-gray-50 border-b border-gray-300 p-3 flex flex-wrap gap-2">
        {/* Text formatting */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => execCommand('bold')}
            className={`p-2 rounded transition-colors ${isActive('bold') ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}
            title="Жирний (Ctrl+B)"
          >
            <strong className="text-sm">B</strong>
          </button>
          <button
            type="button"
            onClick={() => execCommand('italic')}
            className={`p-2 rounded transition-colors ${isActive('italic') ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}
            title="Курсив (Ctrl+I)"
          >
            <em className="text-sm">I</em>
          </button>
          <button
            type="button"
            onClick={() => execCommand('underline')}
            className={`p-2 rounded transition-colors ${isActive('underline') ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}
            title="Підкреслений (Ctrl+U)"
          >
            <u className="text-sm">U</u>
          </button>
          <button
            type="button"
            onClick={() => execCommand('strikeThrough')}
            className={`p-2 rounded transition-colors ${isActive('strikeThrough') ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}
            title="Перекреслений"
          >
            <s className="text-sm">S</s>
          </button>
        </div>

        <div className="w-px h-8 bg-gray-300 mx-1" />

        {/* Headings */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => execCommand('formatBlock', '<h1>')}
            className={`p-2 rounded transition-colors ${isActive('formatBlock', '<h1>') ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}
            title="Заголовок 1"
          >
            H1
          </button>
          <button
            type="button"
            onClick={() => execCommand('formatBlock', '<h2>')}
            className={`p-2 rounded transition-colors ${isActive('formatBlock', '<h2>') ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}
            title="Заголовок 2"
          >
            H2
          </button>
          <button
            type="button"
            onClick={() => execCommand('formatBlock', '<h3>')}
            className={`p-2 rounded transition-colors ${isActive('formatBlock', '<h3>') ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}
            title="Заголовок 3"
          >
            H3
          </button>
          <button
            type="button"
            onClick={() => execCommand('formatBlock', '<p>')}
            className={`p-2 rounded transition-colors ${isActive('formatBlock', '<p>') ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}
            title="Параграф"
          >
            P
          </button>
        </div>

        <div className="w-px h-8 bg-gray-300 mx-1" />

        {/* Lists */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => execCommand('insertUnorderedList')}
            className={`p-2 rounded transition-colors ${isActive('insertUnorderedList') ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}
            title="Маркований список"
          >
            •
          </button>
          <button
            type="button"
            onClick={() => execCommand('insertOrderedList')}
            className={`p-2 rounded transition-colors ${isActive('insertOrderedList') ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}
            title="Нумерований список"
          >
            1.
          </button>
        </div>

        <div className="w-px h-8 bg-gray-300 mx-1" />

        {/* Text alignment */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => execCommand('justifyLeft')}
            className={`p-2 rounded transition-colors ${isActive('justifyLeft') ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}
            title="По лівому краю"
          >
            ⬅
          </button>
          <button
            type="button"
            onClick={() => execCommand('justifyCenter')}
            className={`p-2 rounded transition-colors ${isActive('justifyCenter') ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}
            title="По центру"
          >
            ↔
          </button>
          <button
            type="button"
            onClick={() => execCommand('justifyRight')}
            className={`p-2 rounded transition-colors ${isActive('justifyRight') ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}
            title="По правому краю"
          >
            ➡
          </button>
          <button
            type="button"
            onClick={() => execCommand('justifyFull')}
            className={`p-2 rounded transition-colors ${isActive('justifyFull') ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}
            title="По ширині"
          >
            ⬌
          </button>
        </div>

        <div className="w-px h-8 bg-gray-300 mx-1" />

        {/* Advanced features */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={insertLink}
            className="p-2 rounded bg-white hover:bg-gray-100 border border-gray-200 transition-colors"
            title="Додати посилання"
          >
            🔗
          </button>
          <button
            type="button"
            onClick={insertImage}
            className="p-2 rounded bg-white hover:bg-gray-100 border border-gray-200 transition-colors"
            title="Додати зображення"
          >
            🖼️
          </button>
          <button
            type="button"
            onClick={insertTable}
            className="p-2 rounded bg-white hover:bg-gray-100 border border-gray-200 transition-colors"
            title="Додати таблицю"
          >
            📊
          </button>
          <button
            type="button"
            onClick={insertCode}
            className="p-2 rounded bg-white hover:bg-gray-100 border border-gray-200 transition-colors"
            title="Додати код"
          >
            💻
          </button>
          <button
            type="button"
            onClick={insertQuote}
            className="p-2 rounded bg-white hover:bg-gray-100 border border-gray-200 transition-colors"
            title="Додати цитату"
          >
            💬
          </button>
        </div>

        <div className="w-px h-8 bg-gray-300 mx-1" />

        {/* Utility buttons */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => execCommand('undo')}
            className="p-2 rounded bg-white hover:bg-gray-100 border border-gray-200 transition-colors"
            title="Відмінити (Ctrl+Z)"
          >
            ↩️
          </button>
          <button
            type="button"
            onClick={() => execCommand('redo')}
            className="p-2 rounded bg-white hover:bg-gray-100 border border-gray-200 transition-colors"
            title="Повторити (Ctrl+Y)"
          >
            ↪️
          </button>
          <button
            type="button"
            onClick={() => execCommand('removeFormat')}
            className="p-2 rounded bg-white hover:bg-gray-100 border border-gray-200 transition-colors"
            title="Очистити форматування"
          >
            🗑️
          </button>
        </div>
      </div>

      {/* Editor content */}
      <div className="min-h-48 p-4">
        <div
          ref={editorRef}
          contentEditable
          className="prose max-w-none min-h-40 outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset rounded p-3 border border-gray-200 focus:border-blue-500 transition-colors"
          onInput={handleInput}
          onBlur={handleInput}
          onPaste={(e) => {
            e.preventDefault()
            const text = e.clipboardData.getData('text/plain')
            document.execCommand('insertText', false, text)
            handleInput()
          }}
          dangerouslySetInnerHTML={{ __html: defaultValue }}
        />
      </div>

      {/* Hidden input for form submission */}
      <input type="hidden" name={name} value={htmlContent} />
    </div>
  )
}
