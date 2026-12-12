import { DEFAULT_THUMBNAIL } from "@/constans/app-constans";

export function GalleryCard({
    image,
    title,
}: {
    image: string | null;
    title: string;
}) {
    return (
        <div className="rounded-3xl overflow-hidden relative group aspect-[4/3]">
            <img
                src={image || DEFAULT_THUMBNAIL}
                alt={title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute z-10 inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900 opacity-90 pointer-events-none" />
            <div className="absolute z-20 bottom-0 flex items-end text-xs p-4">
                <h3 className="font-medium text-white">{title}</h3>
            </div>
        </div>
    );
}
