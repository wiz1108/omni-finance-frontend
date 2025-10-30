interface FaceRecognitionModalProps {
    open: boolean;
    handleClose: (event: {}, reason: 'backdropClick' | 'escapeKeyDown') => void;
}
declare const FaceRecognitionModal: ({ open, handleClose }: FaceRecognitionModalProps) => import("react/jsx-runtime").JSX.Element;
export default FaceRecognitionModal;
