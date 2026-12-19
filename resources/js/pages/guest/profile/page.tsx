import { GuestPageHeader } from "@/components/shared/guest-page-header";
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
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="text-sm font-semibold text-amber-300 tracking-wider uppercase">
                            Program Unggulan
                        </span>
                        <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-primary mt-3 font-sans">
                            Program Unggulan Madrasah
                        </h2>
                        <p className="text-slate-600 mt-2 text-base">
                            Berbagai program pembentukan karakter dan keunggulan
                            akademik serta spiritual.
                        </p>
                    </div>
                    <StaffToolbar query={query} updateQuery={updateQuery} />
                    <StaffGrid
                        staffs={staffs}
                        staffPagination={staffPagination}
                    />
                </div>
            </section>
            <section id="fasilitas" className="py-16 bg-slate-100/60">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="text-sm font-semibold text-amber-300 tracking-wider uppercase">
                            Sarana & Prasarana
                        </span>
                        <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-primary mt-3 font-sans">
                            Fasilitas Madrasah
                        </h2>
                        <p className="text-slate-600 mt-2 text-base">
                            Sarana dan prasarana yang mendukung kegiatan belajar
                            mengajar di MI Muhammadiyah Gempolsewu.
                        </p>
                    </div>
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
