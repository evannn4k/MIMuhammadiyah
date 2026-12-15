import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Profil from "./components/Profil";
import Announcement from "./components/Announcement";
import Program from "./components/Program";
import Ekskul from "./components/Ekskul";
import Gallery from "./components/Gallery";
import Faq from "./components/Faq";
import Cta from "./components/Cta";
import {
    type AnnouncementSection,
    type ProgramSection,
    type EkskulSection,
    type GalleryCardProps,
} from "@/types/welcome";
import { Post as PostType } from "@/types/post";
import Post from "./components/Post";
import { Head, usePage } from "@inertiajs/react";
import { Slider } from "@/types/slider";

type WelcomePageComponentProps = {
    sliders: Slider[];
    posts: PostType[];
    galleries: GalleryCardProps[];
    announcements: AnnouncementSection;items
    programs: ProgramSection;
    ekskul: EkskulSection;
};

export default function WelcomePage({
    sliders,
    posts,
    galleries,
    announcements,
    programs,
    ekskul,
}: WelcomePageComponentProps) {
    const { profile } = usePage().props;

    return (
        <>
            <Head title={profile.name} />
            <main>
                <Hero sliders={sliders} />
                <Stats />
                <Profil />
                <Post posts={posts} />
                <Announcement announcements={announcements.cards} />
                <Program programs={programs.cards} />
                <Ekskul ekskuls={ekskul.cards} />
                <Gallery galleries={galleries} />
                <Faq />
            </main>
        </>
    );
}
