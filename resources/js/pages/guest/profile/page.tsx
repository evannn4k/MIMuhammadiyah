import { GuestPageHeader } from "@/components/shared/guest-page-header";
import AboutSection from "./components/AboutSection";
import VisionMissionSection from "./components/VisionMissionSection";
import HistorySection from "./components/HistorySection";
import IdentityBentoSection from "./components/IdentityBentoSection";
import HeadmasterSection from "./components/HeadmasterSection";
import LocationSection from "./components/LocationSection";
import OrgStructureSection from "./components/OrgStructureSection";

export default function ProfilePage({ profile }: { profile?: any }) {
    // Ambil data dari Inertia props (from backend controller), fallback ke data statis prototype
    return (
        <main className="bg-slate-50 min-h-screen">
            <GuestPageHeader
                title="Profile Sekolah"
                description="Mengenal lebih dekat sejarah, identitas, visi misi, serta kepemimpinan Madrasah Ibtidaiyah Muhammadiyah Gempolsewu."
            />
            <AboutSection name={profile.name} tagline={profile.tagline} />
            <VisionMissionSection
                vision={profile.vision}
                mission={profile.mission}
            />
            <HistorySection history={profile.history} />
            <IdentityBentoSection
                name={profile.name}
                tagline={profile.tagline}
                npsn={profile.npsn}
                nsm={profile.nsm}
                accreditation={profile.accreditation}
                accreditation_year={profile.accreditation_year}
                established_year={profile.established_year}
                address={profile.address}
                village={profile.village}
                district={profile.district}
                regency={profile.regency}
                province={profile.province}
                postal_code={profile.postal_code}
                phone={profile.phone}
                whatsapp={profile.whatsapp}
                email={profile.email}
                headmaster_name={profile.headmaster_name}
            />
            <HeadmasterSection
                photo={profile.headmaster_photo_link}
                name={profile.headmaster_name}
                greeting={profile.headmaster_greeting}
            />
            <LocationSection maps_embed_url={profile.maps_embed_url} />
            <OrgStructureSection
                org_structure_image_link={profile.org_structure_image_link}
                name={profile.name}
            />
        </main>
    );
}
