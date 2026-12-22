import { Link } from "@inertiajs/react";
import {
    BookOpen,
    Building2,
    FolderGit2,
    GalleryThumbnails,
    GraduationCap,
    Images,
    LayoutGrid,
    Mail,
    Megaphone,
    Newspaper,
    School,
    Settings,
    ShieldCheck,
    Trophy,
    Users,
} from "lucide-react";
import AppLogo from "@/components/app-logo";
import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";
import { dashboard } from "@/routes";
import dashboardRoutes from "@/routes/dashboard";
import type { NavItem } from "@/types";
import { edit as profileEdit } from "@/routes/profile";

const homeNavItems: NavItem[] = [
    {
        title: "Dashboard",
        href: dashboard(),
        icon: LayoutGrid,
    },
];

const managementNavItems: NavItem[] = [
    {
        title: "Pengguna",
        href: dashboardRoutes.user.index(),
        icon: Users,
        permission: "user.view",
    },
    {
        title: "Peran",
        href: dashboardRoutes.role.index(),
        icon: ShieldCheck,
        permission: "role.manage",
    },
];

const contentNavItems: NavItem[] = [
    {
        title: "Berita",
        href: dashboardRoutes.post.index(),
        icon: Newspaper,
        permission: "post.view",
    },
    {
        title: "Pengumuman",
        href: dashboardRoutes.announcement.index(),
        icon: Megaphone,
        permission: "announcement.view",
    },
    {
        title: "Prestasi",
        href: dashboardRoutes.achievement.index(),
        icon: Trophy,
        permission: "achievement.view",
    },
    {
        title: "Galeri",
        href: dashboardRoutes.gallery.index(),
        icon: Images,
        permission: "gallery.view",
    },
    {
        title: "Slider",
        href: dashboardRoutes.slider.index(),
        icon: GalleryThumbnails,
        permission: "slider.view",
    },
];

const schoolNavItems: NavItem[] = [
    {
        title: "Guru & Staff",
        href: dashboardRoutes.staff.index(),
        icon: GraduationCap,
        permission: "staff.view",
    },
    {
        title: "Fasilitas",
        href: dashboardRoutes.facility.index(),
        icon: Building2,
        permission: "facility.view",
    },
    {
        title: "Profil Sekolah",
        href: dashboardRoutes.schoolProfile.index(),
        icon: School,
        permission: "school-profile.view",
    },
];

const systemNavItems: NavItem[] = [
    {
        title: "Pesan",
        href: dashboardRoutes.contactMessage.index(),
        icon: Mail,
        permission: "contact-message.view",
    },
    {
        title: "Pengaturan",
        href: profileEdit.url(),
        icon: Settings,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton className="hover:bg-sidebar hover:text-foreground" size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={homeNavItems} label="Beranda" />
                <NavMain items={managementNavItems} label="Manajemen" />
                <NavMain items={contentNavItems} label="Konten" />
                <NavMain items={schoolNavItems} label="Profil Sekolah" />
                <NavMain items={systemNavItems} label="Lainnya" />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
