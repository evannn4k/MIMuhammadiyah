import { programs } from "@/constants/programs";
import { Head, usePage } from "@inertiajs/react";
import GuestLayout from "@/layouts/guest/guest-layout";
import { GuestPageHeader } from "@/components/shared/guest-page-header";
import ProgramCard from "@/components/shared/ProgramCard";

export default function ProgramPage() {
    const { profile } = usePage().props;

    return (
        <GuestLayout>
            <Head title={profile.name} />
            <main className="pt-0">
                <GuestPageHeader
                    title="Program Unggulan"
                    description="Siswa didorong untuk mengoptimalkan potensi dan mengamalkan kebaikan dalam kehidupan sehari-hari melalui berbagai pembiasaan positf."
                />
                <div className="container mx-auto px-6 mt-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {programs.map((program) => (
                            <ProgramCard
                                key={program.id}
                                title={program.title}
                                description={program.description}
                                Icon={program.icon}
                            />
                        ))}
                    </div>
                </div>
            </main>
        </GuestLayout>
    );
}