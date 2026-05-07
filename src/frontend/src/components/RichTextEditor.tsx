// ============================================================
// RICH TEXT EDITOR (Tiptap)
// Renders a formatted text area for discussion notes.
// Supports: Bold, Italic, Underline, Bullet List, Numbered List, Links.
// The toolbar buttons at the top control formatting.
// ============================================================

import Link from "@tiptap/extension-link";
import Underline from "@tiptap/extension-underline";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Underline as UnderlineIcon,
} from "lucide-react";
import { useCallback, useEffect } from "react";
import { useMeetingStore } from "../hooks/useMeetingStore";

export function RichTextEditor() {
  const { discussionHtml, setField } = useMeetingStore();

  // Initialize Tiptap editor with extensions
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({
        openOnClick: false, // Don't follow links in editor
        HTMLAttributes: { class: "text-indigo-600 underline" },
      }),
    ],
    content: discussionHtml,
    editorProps: {
      attributes: {
        class:
          "min-h-[180px] px-4 py-3 text-sm leading-relaxed focus:outline-none prose prose-sm max-w-none",
      },
    },
    onUpdate({ editor: e }) {
      // Save HTML back to Zustand store on every change
      setField("discussionHtml", e.getHTML());
    },
  });

  // Sync external state changes (e.g., loading a template)
  useEffect(() => {
    if (editor && discussionHtml !== editor.getHTML()) {
      editor.commands.setContent(discussionHtml || "");
    }
  }, [discussionHtml, editor]);

  // Insert a link via prompt
  const handleSetLink = useCallback(() => {
    if (!editor) return;
    const url = window.prompt("Enter URL:");
    if (!url) {
      editor.chain().focus().unsetLink().run();
      return;
    }
    editor.chain().focus().setLink({ href: url }).run();
  }, [editor]);

  if (!editor) return null;

  // Helper: toolbar button style based on active state
  const toolbarBtn = (active: boolean) =>
    `p-1.5 rounded text-sm transition-colors ${
      active
        ? "bg-indigo-100 text-indigo-700"
        : "text-slate-500 hover:bg-slate-100 hover:text-slate-700"
    }`;

  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
      {/* Formatting toolbar */}
      <div className="flex items-center gap-0.5 px-2 py-1.5 border-b border-slate-200 bg-card flex-wrap">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={toolbarBtn(editor.isActive("bold"))}
          title="Bold"
          aria-label="Bold"
        >
          <Bold className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={toolbarBtn(editor.isActive("italic"))}
          title="Italic"
          aria-label="Italic"
        >
          <Italic className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={toolbarBtn(editor.isActive("underline"))}
          title="Underline"
          aria-label="Underline"
        >
          <UnderlineIcon className="w-3.5 h-3.5" />
        </button>

        <div className="w-px h-4 bg-slate-200 mx-1" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={toolbarBtn(editor.isActive("bulletList"))}
          title="Bullet List"
          aria-label="Bullet List"
        >
          <List className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={toolbarBtn(editor.isActive("orderedList"))}
          title="Numbered List"
          aria-label="Numbered List"
        >
          <ListOrdered className="w-3.5 h-3.5" />
        </button>

        <div className="w-px h-4 bg-slate-200 mx-1" />

        <button
          type="button"
          onClick={handleSetLink}
          className={toolbarBtn(editor.isActive("link"))}
          title="Insert Link"
          aria-label="Insert Link"
        >
          <LinkIcon className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Editor content area */}
      <EditorContent editor={editor} data-ocid="discussion.editor" />
    </div>
  );
}
