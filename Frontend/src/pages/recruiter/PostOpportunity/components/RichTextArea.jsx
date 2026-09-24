import React, { useEffect, useCallback, useId } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import Link from '@tiptap/extension-link';
import PlaceholderExtension from '@tiptap/extension-placeholder';
import CharacterCount from '@tiptap/extension-character-count';
import { Bold, Italic, Link as LinkIcon, List, ListOrdered, Underline as UnderlineIcon, AlignCenter } from 'lucide-react';

const RichTextArea = ({
  label,
  value,
  onChange,
  placeholder = 'Description...',
  maxLength = 4000,
}) => {
  const inputId = useId();

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bulletList: { keepMarks: true, keepAttributes: false },
        orderedList: { keepMarks: true, keepAttributes: false },
      }),
      Underline,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Link.configure({ openOnClick: false, HTMLAttributes: { class: 'text-blue-600 underline cursor-pointer' } }),
      PlaceholderExtension.configure({
        placeholder: placeholder,
        emptyEditorClass: 'before:content-[attr(data-placeholder)] before:text-gray-400 text-sm before:pointer-events-none before:absolute before:left-3.5 before:top-0',
      }),
      CharacterCount.configure({
        limit: maxLength, // Hard-blocks keyboard typing beyond 4000
      }),
    ],
    content: value || '',
    editorProps: {
      attributes: {
        id: inputId,
        className: 'relative w-full min-h-[120px] p-3.5 text-sm text-gray-700 whitespace-pre-wrap focus:outline-none [&_p]:m-0',
      },
      handlePaste(view, event) {
        if (!editor) return false;

        // 1. Measure using editor.getText() to match UI counter exactly
        const currentText = editor.getText();
        const currentLength = currentText.length;
        const availableSpace = maxLength - currentLength;

        // Block immediately if already full
        if (availableSpace <= 0) return true;

        // 2. Normalize raw clipboard text (convert \r\n to \n)
        const rawPastedText = event.clipboardData?.getData('text/plain') || '';
        const pastedText = rawPastedText.replaceAll('\r\n', '\n');

        // 3. Truncate pasted text to match available space exactly
        if (pastedText.length > availableSpace) {
          const truncatedText = pastedText.slice(0, availableSpace);

          // Insert truncated text cleanly using Tiptap's command engine
          editor.chain().focus().insertContent(truncatedText).run();
          return true; // Stop default paste behavior
        }

        return false;
      },
    },
    onUpdate: ({ editor: currentEditor }) => {
      if (!currentEditor || currentEditor.isDestroyed) return;
      if (currentEditor.isEmpty) {
        currentEditor.chain().unsetAllMarks().clearNodes().unsetTextAlign().run();
      }
      onChange?.(currentEditor.getHTML());
    },
  });

  useEffect(() => {
    if (!editor || editor.isDestroyed) return;
    if (value !== undefined && !editor.isFocused && editor.getHTML() !== value) {
      editor.commands.setContent(value || '');
    }
  }, [value, editor]);

  const toggleFormat = useCallback(
    (action) => {
      if (editor) {
        action(editor.chain().focus()).run();
      }
    },
    [editor]
  );

  const handleLinkToggle = useCallback(() => {
    if (!editor) return;
    if (editor.isActive('link')) {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('Enter link URL', previousUrl || 'https://');
    if (url === null) return;
    if (url.trim() === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }, [editor]);

  if (!editor) {
    return null;
  }

  // Uses editor.storage.characterCount.characters() for the UI counter
  const currentLength = editor.storage.characterCount.characters();
  const getButtonClass = (isActive) =>
    `p-1.5 rounded transition-colors ${isActive ? 'bg-blue-100 text-blue-600 font-semibold' : 'hover:text-gray-900 hover:bg-gray-200/60 text-gray-500'
    }`;

  return (
    <div className="flex flex-col gap-1.5 mb-6">
      {label && (
        <label htmlFor={inputId} className="text-base font-bold text-gray-800">
          {label} <span className="text-red-500">*</span>
        </label>
      )}
      <div className="border border-gray-200 rounded-xl overflow-hidden bg-white focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all [&_.ProseMirror]:outline-none [&_.ProseMirror]:border-none [&_.ProseMirror-focused]:outline-none [&_.ProseMirror_ul]:list-disc [&_.ProseMirror_ul]:pl-6 [&_.ProseMirror_ul]:my-2 [&_.ProseMirror_ol]:list-decimal [&_.ProseMirror_ol]:pl-6 [&_.ProseMirror_ol]:my-2 [&_.ProseMirror_li]:my-1 [&_.ProseMirror_strong]:font-bold [&_.ProseMirror_b]:font-bold [&_.ProseMirror_em]:italic [&_.ProseMirror_i]:italic [&_.ProseMirror_u]:underline [&_.ProseMirror_[style*='text-align:_center']]:text-center [&_.ProseMirror_[style*='text-align:center']]:text-center [&_.ProseMirror_[style*='text-align:_right']]:text-right [&_.ProseMirror_[style*='text-align:right']]:text-right">
        {/* Toolbar */}
        <div className="flex items-center gap-1 px-3 py-1.5 border-b border-gray-100 bg-[#F8FAFE] text-gray-500 text-xs select-none flex-wrap">
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => toggleFormat((chain) => chain.toggleBold())} className={getButtonClass(editor.isActive('bold'))} title="Bold" aria-label="Toggle Bold">
            <Bold size={14} />
          </button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => toggleFormat((chain) => chain.toggleItalic())} className={getButtonClass(editor.isActive('italic'))} title="Italic" aria-label="Toggle Italic">
            <Italic size={14} />
          </button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => toggleFormat((chain) => chain.toggleUnderline())} className={getButtonClass(editor.isActive('underline'))} title="Underline" aria-label="Toggle Underline">
            <UnderlineIcon size={14} />
          </button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => toggleFormat((chain) => chain.toggleBulletList())} className={getButtonClass(editor.isActive('bulletList'))} title="Bullet List" aria-label="Toggle Bullet List">
            <List size={14} />
          </button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => toggleFormat((chain) => chain.toggleOrderedList())} className={getButtonClass(editor.isActive('orderedList'))} title="Ordered List" aria-label="Toggle Ordered List">
            <ListOrdered size={14} />
          </button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => toggleFormat((chain) => (editor.isActive({ textAlign: 'center' }) ? chain.unsetTextAlign() : chain.setTextAlign('center')))} className={getButtonClass(editor.isActive({ textAlign: 'center' }))} title="Align Center" aria-label="Toggle Align Center">
            <AlignCenter size={14} />
          </button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={handleLinkToggle} className={getButtonClass(editor.isActive('link'))} title="Link" aria-label="Toggle Link">
            <LinkIcon size={14} />
          </button>
        </div>

        {/* Content Area */}
        <EditorContent
          editor={editor}
          className="min-h-[100px] cursor-text [&_.ProseMirror]:min-h-[100px]"
        />
        {/* Footer */}
        <div className="flex justify-between items-center text-xs text-gray-400 px-4 py-2 border-t border-gray-100 bg-gray-50/50 select-none">
          <span>Supports markdown formatting</span>
          <span className={currentLength >= maxLength ? 'text-red-500 font-semibold' : ''}>
            {currentLength}/{maxLength}
          </span>
        </div>
      </div>
    </div>
  );
};

export default RichTextArea;