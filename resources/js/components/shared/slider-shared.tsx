import type { ReactNode } from 'react';

export interface SliderSharedProps {
    title: string;
    description: string;
    onEdit: (slider: any) => void;
    onDelete: (slider: any) => void;
    onView: (slider: any) => void;
}

export function SliderSummaryCard({ title, description }: { title: string; description: string }) {
    return (
        <div className="p-4 bg-muted rounded-lg border border-border">
            <h3 className="font-medium text-foreground mb-1">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
        </div>
    );
}

export function EmptyStateIcon({ icon, title, description }: {
    icon: React.ReactNode;
    title: string;
    description: string;
}) {
    return (
        <div className="text-center py-12">
            <div className="mx-auto mb-4 w-12 h-12 text-muted-foreground">{icon}</div>
            <h3 className="mb-1 text-lg font-medium text-foreground">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
        </div>
    );
}
