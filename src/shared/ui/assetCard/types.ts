export type AssetCategory = '2D Packs' | 'System' | 'Tools' | 'UI Kits';

export interface AssetCardProps {
    id: number;
    title: string;
    category: AssetCategory;
    image: string;
    isFeatured?: boolean;
    className?: string;
}

export const categoryColors: Record<string, string> = {
    '2D Packs': '#3C5CFF',
    System: '#C6FF00',
    Tools: '#FFFFFF',
    'Game Core': '#FF710B',
};
