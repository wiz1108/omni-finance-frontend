/// <reference types="react" />
interface CheckBoxProps extends React.HTMLAttributes<HTMLInputElement> {
    checked?: boolean;
    label: string;
    [key: string]: any;
}
declare const CheckBox: ({ checked, label, className, ...otherProps }: CheckBoxProps) => import("react/jsx-runtime").JSX.Element;
export default CheckBox;
