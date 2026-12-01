import {
    AlignCenter,
    AlignLeft,
    AlignRight,
    Bold,
    Heading1,
    Heading2,
    Heading3,
    Highlighter,
    Italic,
    List,
    ListOrdered,
    Strikethrough,
} from 'lucide-react';
import { Toggle } from './ui/toggle';
import { Editor, useEditorState } from '@tiptap/react';

export function MenuBar({ editor }: { editor: Editor }) {
    const editorState = useEditorState({
        editor,
        selector: (ctx) => {
            const current = ctx.editor;
            if (!current) {
                return {
                    isBold: false,
                    isItalic: false,
                    isStrike: false,
                    isHighlight: false,
                    isAlignLeft: false,
                    isAlignCenter: false,
                    isAlignRight: false,
                    isBulletList: false,
                    isOrderedList: false,
                    isHeading1: false,
                    isHeading2: false,
                    isHeading3: false,
                };
            }

            return {
                isBold: current.isActive('bold'),
                isItalic: current.isActive('italic'),
                isStrike: current.isActive('strike'),
                isHighlight: current.isActive('highlight'),
                isAlignLeft: current.isActive({ textAlign: 'left' }),
                isAlignCenter: current.isActive({ textAlign: 'center' }),
                isAlignRight: current.isActive({ textAlign: 'right' }),
                isBulletList: current.isActive('bulletList'),
                isOrderedList: current.isActive('orderedList'),
                isHeading1: current.isActive('heading', { level: 1 }),
                isHeading2: current.isActive('heading', { level: 2 }),
                isHeading3: current.isActive('heading', { level: 3 }),
            };
        },
    });

    if (!editor) {
        return null;
    }

    const Options = [
        {
            icon: <Heading1 className="size-4" />,
            onClick: () =>
                editor.chain().focus().toggleHeading({ level: 1 }).run(),
            pressed: editorState.isHeading1,
        },
        {
            icon: <Heading2 className="size-4" />,
            onClick: () =>
                editor.chain().focus().toggleHeading({ level: 2 }).run(),
            pressed: editorState.isHeading2,
        },
        {
            icon: <Heading3 className="size-4" />,
            onClick: () =>
                editor.chain().focus().toggleHeading({ level: 3 }).run(),
            pressed: editorState.isHeading3,
        },
        {
            icon: <Bold className="size-4" />,
            onClick: () => editor.chain().focus().toggleBold().run(),
            pressed: editorState.isBold,
        },
        {
            icon: <Italic className="size-4" />,
            onClick: () => editor.chain().focus().toggleItalic().run(),
            pressed: editorState.isItalic,
        },
        {
            icon: <Strikethrough className="size-4" />,
            onClick: () => editor.chain().focus().toggleStrike().run(),
            pressed: editorState.isStrike,
        },
        {
            icon: <AlignLeft className="size-4" />,
            onClick: () => editor.chain().focus().setTextAlign('left').run(),
            pressed: editorState.isAlignLeft,
        },
        {
            icon: <AlignCenter className="size-4" />,
            onClick: () => editor.chain().focus().setTextAlign('center').run(),
            pressed: editorState.isAlignCenter,
        },
        {
            icon: <AlignRight className="size-4" />,
            onClick: () => editor.chain().focus().setTextAlign('right').run(),
            pressed: editorState.isAlignRight,
        },
        {
            icon: <List className="size-4" />,
            onClick: () => editor.chain().focus().toggleBulletList().run(),
            pressed: editorState.isBulletList,
        },
        {
            icon: <ListOrdered className="size-4" />,
            onClick: () => editor.chain().focus().toggleOrderedList().run(),
            pressed: editorState.isOrderedList,
        },
        {
            icon: <Highlighter className="size-4" />,
            onClick: () => editor.chain().focus().toggleHighlight().run(),
            pressed: editorState.isHighlight,
        },
    ];

    return (
        <div className="flex flex-wrap gap-2">
            {Options.map((option, i) => (
                <Toggle
                    key={i}
                    pressed={option.pressed}
                    onPressedChange={option.onClick}
                >
                    {option.icon}
                </Toggle>
            ))}
        </div>
    );
}
