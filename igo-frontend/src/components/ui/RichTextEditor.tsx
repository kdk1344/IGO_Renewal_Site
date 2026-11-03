"use client";

import { useEffect, useRef } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";

type Props = {
  value: string;                                         // HTML 문자열
  onChange: (html: string) => void;                      // 비어 있으면 "" 로 전달
  onUploadImage?: (file: File) => Promise<string>;       // 업로드 후 이미지 URL 반환. 없으면 이미지 버튼 숨김
  placeholder?: string;
  minHeight?: number;
};

function ToolButton({
  icon,
  label,
  active,
  disabled,
  onClick,
}: {
  icon: string;
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={`w-8 h-8 rounded text-sm transition disabled:opacity-30 ${
        active ? "bg-slate-200 text-slate-900" : "text-slate-600 hover:bg-slate-100"
      }`}
    >
      <i className={icon} />
    </button>
  );
}

export default function RichTextEditor({ value, onChange, onUploadImage, placeholder = "내용을 입력하세요", minHeight = 240 }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    immediatelyRender: false, // Next.js(SSR)에서 hydration 오류 방지
    extensions: [
      StarterKit,
      Image,
      Link.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder }),
    ],
    content: value,
    editorProps: {
      attributes: {
        class: "rich-content px-3 py-2 focus:outline-none",
        style: `min-height:${minHeight}px`,
      },
    },
    onUpdate: ({ editor }) => onChange(editor.isEmpty ? "" : editor.getHTML()),
  });

  // 수정 화면에서 서버 데이터가 나중에 도착하면 에디터에 반영 (타이핑 중에는 건드리지 않음)
  useEffect(() => {
    if (!editor || editor.isFocused) return;
    if ((value || "") !== (editor.isEmpty ? "" : editor.getHTML())) {
      editor.commands.setContent(value || "", false);
    }
  }, [value, editor]);

  if (!editor) return <div className="border border-slate-300 rounded-lg bg-white" style={{ minHeight: minHeight + 44 }} />;

  const setLink = () => {
    const prev = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("링크 주소를 입력하세요 (비우면 링크 해제)", prev ?? "https://");
    if (url === null) return;
    if (url === "") editor.chain().focus().extendMarkRange("link").unsetLink().run();
    else editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const handleImageSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !onUploadImage) return;
    try {
      const src = await onUploadImage(file);
      editor.chain().focus().setImage({ src, alt: file.name }).run();
    } catch (err) {
      alert(err instanceof Error ? err.message : "이미지 업로드에 실패했습니다.");
    }
  };

  return (
    <div className="border border-slate-300 rounded-lg bg-white focus-within:border-primary-500 transition">
      <div className="flex flex-wrap items-center gap-0.5 border-b border-slate-200 px-2 py-1.5 bg-slate-50 rounded-t-lg">
        <ToolButton icon="fa-solid fa-bold" label="굵게" active={editor.isActive("bold")} onClick={() => editor.chain().focus().toggleBold().run()} />
        <ToolButton icon="fa-solid fa-italic" label="기울임" active={editor.isActive("italic")} onClick={() => editor.chain().focus().toggleItalic().run()} />
        <ToolButton icon="fa-solid fa-strikethrough" label="취소선" active={editor.isActive("strike")} onClick={() => editor.chain().focus().toggleStrike().run()} />
        <span className="w-px h-5 bg-slate-200 mx-1" />
        <ToolButton icon="fa-solid fa-heading" label="제목" active={editor.isActive("heading", { level: 2 })} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} />
        <ToolButton icon="fa-solid fa-list-ul" label="글머리 기호" active={editor.isActive("bulletList")} onClick={() => editor.chain().focus().toggleBulletList().run()} />
        <ToolButton icon="fa-solid fa-list-ol" label="번호 매기기" active={editor.isActive("orderedList")} onClick={() => editor.chain().focus().toggleOrderedList().run()} />
        <span className="w-px h-5 bg-slate-200 mx-1" />
        <ToolButton icon="fa-solid fa-link" label="링크" active={editor.isActive("link")} onClick={setLink} />
        {onUploadImage && <ToolButton icon="fa-regular fa-image" label="이미지 삽입" onClick={() => fileRef.current?.click()} />}
        <span className="w-px h-5 bg-slate-200 mx-1" />
        <ToolButton icon="fa-solid fa-rotate-left" label="되돌리기" disabled={!editor.can().undo()} onClick={() => editor.chain().focus().undo().run()} />
        <ToolButton icon="fa-solid fa-rotate-right" label="다시 실행" disabled={!editor.can().redo()} onClick={() => editor.chain().focus().redo().run()} />
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageSelected} />
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
