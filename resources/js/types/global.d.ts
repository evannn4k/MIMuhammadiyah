import type { Auth } from '@/types/auth';
import { SchoolProfileGeneral } from './school-profile';

declare module 'react' {
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

interface Flash {
    success: string | null;
    error: string | null;
    timestamp: number;
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            sidebarOpen: boolean;
            flash: Flash;
            [key: string]: unknown;
            profile: SchoolProfileGeneral;
        };
    }
}
