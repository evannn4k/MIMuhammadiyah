import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { MenuBar } from './menu-bar';
import TextAlign from '@tiptap/extension-text-align';
import Highlight from '@tiptap/extension-highlight';
import { Card, CardContent, CardHeader } from './ui/card';
import { FormFieldProps } from './form-field';
import { cn } from '@/lib/utils';
import { Field, FieldError } from './ui/field';
import { Label } from './ui/label';

export function RichEditor({
    name,
    label,
    value,
    onChange,
    onCheckedChange,
    placeholder = '',
    disabled = false,
    className,
    required,
    error,
}: FormFieldProps) {
    const editor = useEditor({
        extensions: [
            StarterKit,
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            Highlight,
        ],
        content: typeof value == 'string' ? value : '',
        editorProps: {
            attributes: {
                class: 'prose outline-none',
            },
        },
        onUpdate: ({ editor }) => {
            const content = editor.getHTML() ?? '';
            onChange?.(content);
        },
    });

    const errorId = `${name}-error`;
    const invalid = Boolean(error);

    return (
        <Field className={cn('flex w-full flex-col gap-2', className)}>
            {label && (
                <Label
                    htmlFor={name}
                    className={cn(invalid && 'text-destructive')}
                >
                    {label}
                    {required && <span className="text-destructive">*</span>}
                </Label>
            )}
            <Card className={cn('gap-0 p-0', className)}>
                <CardHeader className="border-b bg-muted/50 p-2 !pb-0">
                    <MenuBar editor={editor} />
                </CardHeader>
                <CardContent className="p-4">
                    <EditorContent editor={editor} />
                </CardContent>
            </Card>
            {invalid && (
                <FieldError id={errorId} className="text-xs font-medium">
                    {error}
                </FieldError>
            )}
        </Field>
    );
}
