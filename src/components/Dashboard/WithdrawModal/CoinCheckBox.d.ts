/// <reference types="react" />
interface CheckBoxProps extends React.HTMLAttributes<HTMLInputElement> {
    checked?: boolean;
    label: string;
    image: string;
    price: string;
    [key: string]: any;
}
declare const CoinCheckBox: ({ checked, label, image, price }: CheckBoxProps) => import("react/jsx-runtime").JSX.Element;
export default CoinCheckBox;
