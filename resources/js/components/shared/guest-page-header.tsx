type GuestPageHeaderProps = {
    title: string;
    description?: string;
    badge?: string;
    icon?: React.ReactNode;
};

export function GuestPageHeader({
    title,
    description,
    badge,
    icon,
}: GuestPageHeaderProps) {
    return (
        <section className="bg-gradient-to-b from-slate-900 to-slate-800 pb-14 pt-28 text-white">
            <div className="container mx-auto px-6 text-center">
                {icon && (
                    <div className="mb-4 flex justify-center">
                        {icon}
                    </div>
                )}
                {badge && (
                    <span className="text-amber-600 font-semibold text-sm tracking-wider uppercase block mb-2 flex items-center justify-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        {badge}
                    </span>
                )}
                <h1
                    className="text-4xl lg:text-5xl font-bold mb-4 font-sans tracking-tight"
                    data-aos="fade-down"
                >
                    {title}
                </h1>
                {description && (
                    <p
                        className="text-slate-300 max-w-xl mx-auto text-base lg:text-lg"
                        data-aos="fade-up"
                        data-aos-delay="100"
                    >
                        {description}
                    </p>
                )}
            </div>
        </section>
    );
}
