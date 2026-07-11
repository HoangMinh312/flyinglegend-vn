import { useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import ImageResize from "tiptap-extension-resize-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import MediaGalleryModal from "./MediaGalleryModal";

interface TipTapEditorProps {
  content: string | Record<string, any>; // HTML string or JSON
  onChange: (json: Record<string, any>) => void;
}

export default function TipTapEditor({ content, onChange }: TipTapEditorProps) {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  const handleImageSelect = (url: string) => {
    if (editor) {
      editor.chain().focus().setImage({ src: url }).run();
    }
    setIsGalleryOpen(false);
  };

  const editor = useEditor({
    extensions: [
      StarterKit,
      ImageResize,
      Link,
      Placeholder.configure({
        placeholder: "Viết nội dung bài báo ở đây...",
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      // Return JSON content so we can render it dynamically on the frontend
      onChange(editor.getJSON());
    },
    editorProps: {
      attributes: {
        class: "prose prose-sm sm:prose lg:prose-lg mx-auto focus:outline-none min-h-[500px] border rounded-b p-4 max-w-none bg-white",
      },
    },
  });

  if (!editor) return null;

  return (
    <div className="border rounded shadow-sm bg-white overflow-hidden">
      {/* Editor Toolbar */}
      <div className="flex flex-wrap items-center gap-2 p-2 border-b bg-gray-50">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
            editor.isActive("bold") ? "bg-blue-100 text-blue-700" : "hover:bg-gray-200 text-gray-700"
          }`}
        >
          Bold
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
            editor.isActive("italic") ? "bg-blue-100 text-blue-700" : "hover:bg-gray-200 text-gray-700"
          }`}
        >
          Italic
        </button>
        <div className="w-px h-6 bg-gray-300 mx-1" />
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
            editor.isActive("heading", { level: 2 }) ? "bg-blue-100 text-blue-700" : "hover:bg-gray-200 text-gray-700"
          }`}
        >
          H2
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
            editor.isActive("heading", { level: 3 }) ? "bg-blue-100 text-blue-700" : "hover:bg-gray-200 text-gray-700"
          }`}
        >
          H3
        </button>
        <div className="w-px h-6 bg-gray-300 mx-1" />
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
            editor.isActive("bulletList") ? "bg-blue-100 text-blue-700" : "hover:bg-gray-200 text-gray-700"
          }`}
        >
          Bullet List
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
            editor.isActive("orderedList") ? "bg-blue-100 text-blue-700" : "hover:bg-gray-200 text-gray-700"
          }`}
        >
          Numbered List
        </button>
        
        <div className="flex-1" />
        <button
          type="button"
          onClick={() => setIsGalleryOpen(true)}
          className="px-4 py-1.5 rounded text-sm font-medium bg-blue-100 hover:bg-blue-200 text-blue-800 transition-colors shadow-sm"
        >
          Thư viện ảnh
        </button>
      </div>

      {/* Editor Content Area */}
      <EditorContent editor={editor} className="bg-gray-50/30" />
      
      <MediaGalleryModal 
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        onSelect={handleImageSelect}
      />
    </div>
  );
}
