interface SideBarAccorditionItemProps {
    icon: string;
    label: string;
    labels: Array<string>;
    links?: Array<string>;
    open?: boolean;
    onExpand: (expanded: boolean) => void;
}
declare const SideBarAccordionItem: ({ icon, label, labels, links, open, onExpand }: SideBarAccorditionItemProps) => import("react/jsx-runtime").JSX.Element;
export default SideBarAccordionItem;
