interface FingerprintModalProps {
    open: boolean;
    handleClose: (event: {}, reason: 'backdropClick' | 'escapeKeyDown') => void;
}
declare const FingerprintModal: ({ open, handleClose }: FingerprintModalProps) => import("react/jsx-runtime").JSX.Element;
export default FingerprintModal;
