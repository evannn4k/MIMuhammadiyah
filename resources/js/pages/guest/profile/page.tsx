import { GuestPageHeader } from "@/components/shared/guest-page-header";
import { SectionHeader } from "@/components/shared/section-header";
import AboutSection from "./components/AboutSection";
import VisionMissionSection from "./components/VisionMissionSection";
import HistorySection from "./components/HistorySection";
import IdentityBentoSection from "./components/IdentityBentoSection";
import HeadmasterSection from "./components/HeadmasterSection";
import LocationSection from "./components/LocationSection";
import OrgStructureSection from "./components/OrgStructureSection";
import StaffGrid from "./components/StaffGrid";
import StaffToolbar from "./components/StaffToolbar";
import FacilityGrid from "./components/FacilityGrid";
import FacilityToolbar from "./components/FacilityToolbar";
import { profile as profileRoute } from "@/routes";
import { useQueryParams } from "@/hooks/use-query-params";
import type { Staff } from "@/types/staff";
import type { Facility } from "@/types/facility";
import type { SimplePagination } from "@/types/pagination";

export default function ProfilePage({
    profile,
    staffs,
    staffPagination,
    facilities,
    facilityPagination,
    filters,
}: {
    profile?: any;
    staffs: Staff[];
    staffPagination: SimplePagination;
    facilities: Facility[];
    facilityPagination: SimplePagination;
    filters?: {
        type?: string;
        staff_page?: number;
        condition?: string;
        facility_page?: number;
    };
}) {
    const { query, updateQuery } = useQueryParams(
        profileRoute.url(),
        filters ?? {},
    );

    return (
        <main className="bg-slate-50 min-h-screen">
            <GuestPageHeader
                title="Profile Sekolah"
                description="Mengenal lebih dekat sejarah, identitas, visi misi, serta kepemimpinan Madrasah Ibtidaiyah Muhammadiyah Gempolsewu."
            />
            <AboutSection
                name={profile.name}
                tagline={profile.tagline}
                logo={profile.logo_url}
            />
            <HeadmasterSection
                photo={profile.headmaster_photo_url}
                name={profile.headmaster_name}
                greeting={profile.headmaster_greeting}
            />
            <VisionMissionSection
                vision={profile.vision}
                mission={profile.mission}
            />
            <HistorySection history={profile.history} />
            <IdentityBentoSection
                name={profile.name}
                npsn={profile.npsn}
                nsm={profile.nsm}
                accreditation={profile.accreditation}
                accreditation_year={profile.accreditation_year}
                established_year={profile.established_year}
                headmaster_name={profile.headmaster_name}
            />
            <section id="guru-staff" className="py-16">
                <div className="container mx-auto px-6">
                    <SectionHeader
                        badge="PENDIDIK & TENAGA KEPENDIDIKAN"
                        title="Guru & Staf Madrasah"
                        description="Tenaga pendidik dan kependidikan yang berdedikasi dalam mendidik dan mendukung kegiatan belajar mengajar di MI Muhammadiyah Gempolsewu."
                        secondary
                    />
                    <StaffToolbar query={query} updateQuery={updateQuery} />
                    <StaffGrid
                        staffs={staffs}
                        staffPagination={staffPagination}
                    />
                </div>
            </section>
            <section id="fasilitas" className="py-16 bg-slate-100/60">
                <div className="container mx-auto px-6">
                    <SectionHeader
                        badge="Sarana & Prasarana"
                        title="Fasilitas Madrasah"
                        description="Sarana dan prasarana yang mendukung kegiatan belajar mengajar di MI Muhammadiyah Gempolsewu."
                        secondary
                    />
                    <FacilityToolbar query={query} updateQuery={updateQuery} />
                    <FacilityGrid
                        facilities={facilities}
                        facilityPagination={facilityPagination}
                    />
                </div>
            </section>
        </main>
    );
}
