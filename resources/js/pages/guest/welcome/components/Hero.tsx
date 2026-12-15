import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    type CarouselApi,
} from "@/components/ui/carousel";
import { useEffect, useRef, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import { Slider } from "@/types/slider";

export default function Hero({ sliders }: { sliders: Slider[] }) {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!api) {
            return;
        }

        setCount(api.scrollSnapList().length);
        setCurrent(api.selectedScrollSnap() + 1);

        api.on("select", () => {
            setCurrent(api.selectedScrollSnap() + 1);
        });
    }, [api]);

    const plugin = useRef(Autoplay({ delay: 5000, stopOnInteraction: false }));

    return (
        <section
            data-hero
            className="relative min-h-dvh w-full overflow-hidden flex items-center"
        >
            <div className="absolute z-10 inset-0 bg-gradient-to-l from-transparent to-slate-900 opacity-95 pointer-events-none" />
            <div className="relative w-full w-full">
                <Carousel
                    plugins={[plugin.current]}
                    setApi={setApi}
                    opts={{
                        loop: true,
                    }}
                    className="w-full p-0 m-0"
                >
                    <CarouselContent>
                        {sliders.map((slider) => (
                            <CarouselItem
                                key={slider.id}
                                className="bg-red-200 flex h-dvh p-0"
                            >
                                <img
                                    src={slider.image_url}
                                    alt={slider.title}
                                    className="object-cover h-full w-full"
                                />
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
                <div className="absolute bottom-10 inset-x-0 z-20 flex flex-col justify-center items-center gap-2">
                    {sliders.map((slider, index) => {
                        if (index + 1 != current) {
                            return null;
                        }
                        return (
                            <p
                                key={slider.id}
                                className="text-slate-100 text-base capitalize text-xs"
                            >
                                {slider.title}
                            </p>
                        );
                    })}
                    <div className="flex justify-center gap-2">
                        {Array.from({ length: count }).map((_, index) => (
                            <button
                                key={index}
                                className={cn(
                                    "h-2.5 w-2.5 rounded-full border transition-all bg-slate-100 hover:bg-slate-200/50",
                                    index + 1 === current && "w-8",
                                )}
                                onClick={() => api?.scrollTo(index)}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <div className="absolute inset-x-0 container mx-auto px-6 py-24 lg:py-32 z-20 pointer-events-none">
                <div className="lg:max-w-7/11 w-full flex flex-col gap-8 text-white">
                    <div className="flex flex-col gap-4">
                        <h1 className="text-[44px] lg:text-[64px] font-bold leading-[1.15] tracking-tight font-sans">
                            <span className="font-medium text-white/95">
                                Mewujudkan Generasi{" "}
                            </span>
                            <span className="font-light italic">Cerdas, </span>
                            <span className="font-light italic">Kreatif </span>
                            <span className="font-medium text-white/95">
                                dan Berakhlak{" "}
                            </span>
                            <span className="font-light italic">Mulia</span>
                        </h1>
                        <p className="text-[16px] lg:text-[22px] text-slate-200 leading-relaxed max-w-[650px] font-sans">
                            Madrasah Ibtidaiyah Muhammadiyah Gempolsewu, sekolah
                            Islam modern dengan perpaduan Kurikulum Nasional dan
                            ISMUBA.
                        </p>
                    </div>

                    <div className="flex flex-col lg:flex-row items-start gap-4 pt-2">
                        <Button
                            asChild
                            className="pointer-events-auto w-auto !p-5 text-lg font-semibold rounded-full transition-transform active:scale-95 shadow-lg"
                        >
                            <a href="#ppdb" className="flex items-center gap-2">
                                Daftar Sekarang
                                <svg
                                    className="h-5 w-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                                    />
                                </svg>
                            </a>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
