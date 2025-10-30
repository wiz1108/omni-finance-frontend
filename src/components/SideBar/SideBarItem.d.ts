import { ReactNode } from 'react';
interface SideBarItemProps {
    active?: boolean;
    icon?: ReactNode;
    label: string;
    link?: string;
}
declare const SideBarItem: ({ icon, active, label, link }: SideBarItemProps) => import("react/jsx-runtime").JSX.Element;
export default SideBarItem;
