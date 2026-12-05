import * as React from "react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Field, FieldError } from "./ui/field";
import { Button } from "./ui/button";
import { Upload } from "lucide-react";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "@/components/ui/input-group";

export interface FormFieldProps {
    name: string;
    label?: string;
    type?:
        | "text"
        | "number"
        | "file"
        | "email"
        | "password"
        | "textarea"
        | "select"
        | "date"
        | "checkbox"
        | "switch"
        | "group";
    defaultValue?: string | number | readonly string[] | undefined | boolean;
    value?: string | number | readonly string[] | undefined | boolean;
    onChange?: (
        value: string | number | readonly string[] | File | boolean | null,
    ) => void;
    onCheckedChange?: (checked: boolean) => void;
    placeholder?: string;
    options?: { label: string; value: string | number }[];
    rows?: number;
    disabled?: boolean;
    className?: string;
    required?: boolean;
    error?: string;
    icon?: React.ReactNode;
}

export default function FormField({
    name,
    label,
    type = "text",
    defaultValue,
    value,
    onChange,
    onCheckedChange,
    placeholder = "",
    options = [],
    rows,
    disabled = false,
    className,
    required,
    error,
    icon,
}: FormFieldProps) {
    const errorId = `${name}-error`;
    const invalid = Boolean(error);
    const ariaProps = {
        "aria-invalid": invalid,
        "aria-describedby": invalid ? errorId : undefined,
    };

    const isControlled = value !== undefined;

    return (
        <Field className={cn("flex w-full flex-col gap-2", className)}>
            {label && type !== "checkbox" && type !== "switch" && (
                <Label
                    htmlFor={name}
                    className={cn(invalid && "text-destructive")}
                >
                    {label}
                    {required && <span className="text-destructive">*</span>}
                </Label>
            )}

            {type === "textarea" ? (
                <Textarea
                    id={name}
                    name={name}
                    value={isControlled ? (value as string) : undefined}
                    defaultValue={
                        !isControlled
                            ? (defaultValue as
                                  | string
                                  | number
                                  | readonly string[]
                                  | undefined)
                            : undefined
                    }
                    onChange={(e) => onChange?.(e.target.value)}
                    placeholder={placeholder}
                    rows={rows}
                    disabled={disabled}
                    {...ariaProps}
                />
            ) : type === "select" ? (
                <Select
                    name={name}
                    value={isControlled ? String(value) : undefined}
                    defaultValue={
                        !isControlled
                            ? defaultValue !== undefined
                                ? String(defaultValue)
                                : undefined
                            : undefined
                    }
                    onValueChange={(val) => onChange?.(val)}
                    disabled={disabled}
                >
                    <SelectTrigger id={name} className="w-full" {...ariaProps}>
                        <SelectValue placeholder={placeholder} />
                    </SelectTrigger>
                    <SelectContent position="item-aligned">
                        <SelectGroup>
                            <SelectLabel>{placeholder}</SelectLabel>
                            {options.map((opt) => (
                                <SelectItem
                                    key={opt.value}
                                    value={String(opt.value)}
                                >
                                    {opt.label}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            ) : type === "checkbox" ? (
                <div className="flex items-center gap-2">
                    <Checkbox
                        id={name}
                        name={name}
                        checked={isControlled ? Boolean(value) : undefined}
                        defaultChecked={
                            !isControlled ? Boolean(defaultValue) : undefined
                        }
                        onCheckedChange={onCheckedChange}
                        disabled={disabled}
                        value="1"
                        {...ariaProps}
                    />
                    <Label
                        htmlFor={name}
                        className="cursor-pointer select-none"
                    >
                        {label}
                    </Label>
                </div>
            ) : type === "switch" ? (
                <div className="flex items-center gap-2">
                    <Switch
                        id={name}
                        name={name}
                        checked={isControlled ? Boolean(value) : undefined}
                        defaultChecked={
                            !isControlled ? Boolean(defaultValue) : undefined
                        }
                        onCheckedChange={onCheckedChange}
                        disabled={disabled}
                        {...ariaProps}
                    />
                    <Label
                        htmlFor={name}
                        className="cursor-pointer select-none"
                    >
                        {label}
                    </Label>
                </div>
            ) : type === "file" ? (
                <>
                    <Input
                        id={name}
                        name={name}
                        type={type}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            const file = e.target.files
                                ? e.target.files[0]
                                : null;
                            onChange?.(file ?? null);
                        }}
                        placeholder={placeholder}
                        disabled={disabled}
                        {...ariaProps}
                        className="hidden"
                    />
                    <Button
                        type="button"
                        variant="outline"
                        className="flex-1 gap-2"
                        disabled={disabled}
                        asChild
                    >
                        <label htmlFor={name}>
                            <Upload className="size-4" />
                            Upload
                        </label>
                    </Button>
                </>
            ) : type === "group" ? (
                <InputGroup>
                    {icon && <InputGroupAddon>{icon}</InputGroupAddon>}
                    <InputGroupInput
                        id={name}
                        name={name}
                        value={isControlled ? (value as string) : undefined}
                        defaultValue={
                            !isControlled
                                ? (defaultValue as
                                      | string
                                      | number
                                      | readonly string[]
                                      | undefined)
                                : undefined
                        }
                        onChange={(e) => onChange?.(e.target.value)}
                        placeholder={placeholder}
                        disabled={disabled}
                        {...ariaProps}
                    />
                </InputGroup>
            ) : (
                <Input
                    id={name}
                    name={name}
                    type={type}
                    value={
                        isControlled ? (value as string | number) : undefined
                    }
                    defaultValue={
                        !isControlled
                            ? (defaultValue as
                                  | string
                                  | number
                                  | readonly string[]
                                  | undefined)
                            : undefined
                    }
                    onChange={(e) => onChange?.(e.target.value)}
                    placeholder={placeholder}
                    disabled={disabled}
                    {...ariaProps}
                />
            )}

            {invalid && (
                <FieldError id={errorId} className="text-xs font-medium">
                    {error}
                </FieldError>
            )}
        </Field>
    );
}
