/// <reference types="react" />
interface TabsProps extends React.HTMLAttributes<HTMLInputElement> {
    labels?: Array<string>;
    [key: string]: any;
}
declare function ContrastTabs({ labels, className, value, onChange, ...otherProps }: TabsProps): import("react/jsx-runtime").JSX.Element;
export default ContrastTabs;
