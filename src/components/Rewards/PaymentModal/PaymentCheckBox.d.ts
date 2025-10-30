/// <reference types="react" />
interface CheckBoxProps extends React.HTMLAttributes<HTMLInputElement> {
    checked?: boolean;
    name: string;
    image: string;
    [key: string]: any;
}
declare const PaymentCheckBox: ({ checked, name, image }: CheckBoxProps) => import("react/jsx-runtime").JSX.Element;
export default PaymentCheckBox;
