import type { Facility } from '@/types/facility';

export const mockFacilities: Facility[] = [
    {
        id: 1,
        name: 'Laboratorium Komputer & AI',
        slug: '/fasilitas/lab-komputer-ai',
        description:
            'Fasilitas 40 unit PC workstation high-spec, AC sentral, koneksi internet gigabit untuk pembelajaran programming, machine learning, dan multimedia interaktif.',
        image_url:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuB5UT-rJdZNKtKKf4zyL7E8dZswEpF79BgkG8W5mVoLp4r8Z22iyOK1YtF367sPJlHHt8JtlU3DQ0Quvarm9SzvM02zvdxQbLFxDZC1_T1ACd6ybe9I4CuDpBLGzEj-peVHoyEo3p8Ra5lxl023nk5UQDVpX33YiPRUhLKu_O009aEuF4jUT4KeERgV0bjNmfk82skvAZyN7dyqwAuuM8jI2WVk1ReBwG0RpMW1bZoq',
        capacity: 40,
        capacity_label: '40 Siswa',
        condition: 'good',
        status: 'active',
        published: true,
    },
    {
        id: 2,
        name: 'Perpustakaan Digital Ki Hajar Dewantara',
        slug: '/fasilitas/perpustakaan-digital',
        description:
            'Perpustakaan modern dengan katalog OPAC terintegrasi, ruang baca hening, 15 unit tablet baca digital, dan koleksi 18.000+ buku fisik & e-book.',
        image_url:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuDzasEel_wDJ2cRfRxPgO9orLWTLixzFBkwVC0g8zTe4CYpL7N_oNSrXjJVPz1TsxRzeML9zNa9EbIEBuIJUN9STbtp6582v3JbyOXCcMVfufoOgOLEqK1pvjaeAzFyijaCuGVpY9Ea4D0Yctsblsq_-xGIj7GaglCJovrBbrnfOnYi1a76p0yVnNIhY1Gib6fA3GFSzVjldfZhCLGwQUSoZjXXc1_5Un4R8sRs7Qsm',
        capacity: 120,
        capacity_label: '120 Pengunjung',
        condition: 'good',
        status: 'active',
        published: true,
    },
    {
        id: 3,
        name: 'Gelanggang Olahraga Indoor (GOR)',
        slug: '/fasilitas/gor-indoor-multiguna',
        description:
            'Gedung olahraga serbaguna berlantai parket kayu sintetis, tribun penonton kapasitas 350 kursi, papan skor digital, dan fasilitas bulu tangkis serta basket.',
        image_url:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuA2RwxZVD-hlI0rRlRNpqgw-x3Il53HZ_s-SZsTA0yO_A_diINqdD1UrBu_F1K9AXWjmdOLx7v-ZbR5pRob8ktYqNs7OwAC-BceO9ZGywDTDc-BiNi3aWpd-EiMv5sFZbcE5G62eYAi6bzmWGaMSCaSvMShk7SNiD_X--xshTTfgzx3UF-vH3rhEHNbktr7u_I4qlYAQsx6tCAMDGC2ce7qUCAmA_DB-LzuJ6C9pDLM',
        capacity: 350,
        capacity_label: '350 Siswa & Atlet',
        condition: 'fair',
        status: 'active',
        published: true,
    },
    {
        id: 4,
        name: 'Laboratorium Sains & Biologi Terpadu',
        slug: '/fasilitas/lab-sains-biologi',
        description:
            'Dilengkapi mikroskop binokuler elektrik, lemari asam fume hood standar ISO, wastafel cuci khusus laboratorium, dan alat peraga biologi anatomi lengkap.',
        image_url:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAJ3NZmNM1XCSDd-w-WSbVJYxJi8TU5EbF5kzJtViTXsrLmbDAC4Vjrc72g4xHcoj8vZ6MYrG2aHS1XG4TwXsRVgnKZd37vIBEEFL9UFDNdNUEAbONJ1JtPffGEc3CVFAtjSinLvcrcrOWTRITweax04OEIkWwTSK5WW7AIqi8y1Zeg91rKnqpm3emqSeIARk7r5qhVloSLvU60gCOu30lYAgAxdS0C5_qVX5U98uCp',
        capacity: 36,
        capacity_label: '36 Siswa',
        condition: 'good',
        status: 'active',
        published: true,
    },
    {
        id: 5,
        name: 'Ruang Audio Visual & Teater Mini',
        slug: '/fasilitas/teater-mini-audiovisual',
        description:
            'Ruang seminar bertingkat berperedam suara, proyektor laser 4K, tata suara Dolby Atmos. Sedang dalam jadwal perbaikan pendingin ruangan (AC Central).',
        image_url:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCJlAwUFr-Tm3gD6vJWujZg-ThP9ebg4o2dY_rOuZvUs-p3PtMHt80LwwOFp61DVbYLPzgsXp347z_tyoyZ-Oi7StVin7Pcj7d2uY5GUod_HfS0GT1gDMEcCsG1IU4tV8DXRDIJChmbw-EbvQAFAvAqzKKRwnHRTE2XQwx2G7UnDxSsgnksPTLoVxWj6s7oo34ph6t648MdK6ahEUrjRNXxR8jabIBfJrXsBmDMMCh3',
        capacity: 85,
        capacity_label: '85 Siswa',
        condition: 'repair',
        status: 'active',
        published: false,
    },
    {
        id: 6,
        name: 'Smart Classroom Kelas X-1 Unggulan',
        slug: '/fasilitas/smart-classroom-x1',
        description:
            'Ruang kelas generasi baru dengan Interactive Flat Panel 86 inci, meja kursi fleksibel kolaboratif, loker personal siswa, dan sistem absensi RFID.',
        image_url:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCYmsvR4xf1wbiabNG1T0sVwjTY0Sl6e_3GleeCsuTg2es2i6eYaUKp72b3AhdOqsfA9dIctMssBi2C-k6o-yHOy_5DgWucZ0Vexh-zrwAjkDujYfmoFnprELDMHDkCldCksJPNmkAH4UQcqMIPX7gmFJb0R4SBf8PThFxduRhlEuUmQ8L_o5rhynjPDZ8e5Ubd046oQrd-9Ni94IaSUTybwRwRTKdi4-p94WcRQ82R',
        capacity: 32,
        capacity_label: '32 Siswa',
        condition: 'good',
        status: 'active',
        published: true,
    },
];

export function mockFacilitySummary() {
    return {
        total: 36,
        good: 30,
        repair: 2,
        active_web: 34,
    };
}
