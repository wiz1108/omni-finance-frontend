import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Link } from 'react-router-dom';
import cx from 'classnames';
import { Box, Button, InputAdornment, TextField, Typography } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import ApartmentItem from '../ApartmentItem';
import DetailModal from '../DetailModal';
import PaymentAmountModal from '../PaymentAmountModal';
import PaymentModal from '../PaymentModal';
import ConfirmationModal from '../ConfirmationModal';
import CompleteModal from '../CompleteModal';
import detailStyles from '../ApartmentDetail/index.module.scss';
import apartmentStyles from '../index.module.scss';
import bookingStyles from '@/components/Booking/index.module.scss';
import styles from '@/styles/common.module.scss';
const ApartmentDetail = () => {
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [showAmountModal, setShowAmountModal] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [showConfirmationModal, setShowConfirmationModal] = useState(false);
    const [showCompleteModal, setShowCompleteModal] = useState(false);
    return _jsxs(Box, { className: apartmentStyles.container, children: [_jsxs(Box, { className: apartmentStyles.topContainer, children: [_jsxs(Box, { className: styles.container, children: [_jsxs(Link, { to: '/booking', className: apartmentStyles.backContainer, children: [_jsx(ArrowBack, { className: cx(styles.mr2, styles.fs20) }), _jsx(Typography, { className: apartmentStyles.backText, children: "Back" })] }), _jsx(Typography, { className: apartmentStyles.title, children: "Flight Apartment" })] }), _jsx(TextField, { placeholder: 'Search here', className: bookingStyles.searchBox, variant: 'outlined', slotProps: {
                            input: {
                                startAdornment: (_jsx(InputAdornment, { position: 'start', children: _jsx("img", { src: '/assets/icons/search.png', alt: 'Not Found' }) })),
                            },
                        }, sx: {
                            '& .MuiOutlinedInput-root': {
                                borderRadius: '8px',
                                backgroundColor: 'white'
                            },
                        } })] }), _jsxs(Box, { className: detailStyles.aptDetailContainer, children: [_jsxs(Box, { className: detailStyles.aptInfoContainer, children: [_jsx("img", { src: '/assets/images/apartment.jpg', className: cx(apartmentStyles.aptImage, styles.mb6) }), _jsxs(Box, { className: detailStyles.aptDetailInfoContainer, children: [_jsxs(Box, { children: [_jsx(Typography, { className: detailStyles.aptName, children: "Pan Pacific Apartment" }), _jsxs(Box, { className: detailStyles.locationContainer, children: [_jsx("img", { src: '/assets/icons/location.png' }), _jsx(Typography, { className: detailStyles.locationLabel, children: "Karwan Bazar, Dhaka 1212" })] }), _jsxs(Box, { className: detailStyles.starContainer, children: [_jsx("img", { src: '/assets/icons/star.png' }), _jsx("img", { src: '/assets/icons/star.png' }), _jsx("img", { src: '/assets/icons/star.png' }), _jsx("img", { src: '/assets/icons/star.png' })] }), _jsx(Typography, { className: detailStyles.description, children: "To get a budget friendly apartment, there is this amazing 1200 Square Feet apartment.This beautifully designed room has a king-size bed with sumptuous bed linen ensuring a great night's sleep. TV is complemented by luxurious products in our bespoke signature scent. The rooms of this category are Non-View with the features of Full Blackout & outside Noise-free due to their location in the middle of the building." }), _jsx(Typography, { className: detailStyles.facilitiesLabel, children: "Facilities" }), _jsxs(Box, { className: detailStyles.infoContainer, children: [_jsxs(Box, { className: apartmentStyles.infoItem, children: [_jsx("img", { src: '/assets/icons/house.png' }), _jsx(Typography, { className: apartmentStyles.infoLabel, children: "2 Bedroom" })] }), _jsxs(Box, { className: apartmentStyles.infoItem, children: [_jsx("img", { src: '/assets/icons/2 User.png' }), _jsx(Typography, { className: apartmentStyles.infoLabel, children: "3 People" })] }), _jsxs(Box, { className: apartmentStyles.infoItem, children: [_jsx("img", { src: '/assets/icons/format-square.png' }), _jsx(Typography, { className: apartmentStyles.infoLabel, children: "1200 sqft" })] })] })] }), _jsx(Typography, { className: detailStyles.price, children: "$120" })] })] }), _jsxs(Box, { className: detailStyles.aptMapContainer, children: [_jsx(Box, { className: detailStyles.mapBox, children: _jsx(Typography, { children: "This is Map" }) }), _jsx(Button, { variant: 'contained', className: detailStyles.bookNowButton, onClick: () => setShowDetailModal(true), children: "Book Now" })] })] }), _jsx(Typography, { className: detailStyles.relatedLabel, children: "Related Apartment" }), _jsxs(Box, { className: apartmentStyles.listRow, children: [_jsx(ApartmentItem, {}), _jsx(ApartmentItem, {}), _jsx(ApartmentItem, {}), _jsx(ApartmentItem, {})] }), _jsx(DetailModal, { open: showDetailModal, onClose: () => setShowDetailModal(false), onSubmit: () => {
                    setShowDetailModal(false);
                    setShowAmountModal(true);
                } }), _jsx(PaymentAmountModal, { open: showAmountModal, onClose: () => setShowAmountModal(false), onSubmit: () => {
                    setShowAmountModal(false);
                    setShowPaymentModal(true);
                } }), _jsx(PaymentModal, { open: showPaymentModal, onClose: () => setShowPaymentModal(false), onSubmit: () => {
                    setShowPaymentModal(false);
                    setShowConfirmationModal(true);
                } }), _jsx(ConfirmationModal, { open: showConfirmationModal, onClose: () => setShowConfirmationModal(false), onSubmit: () => {
                    setShowConfirmationModal(false);
                    setShowCompleteModal(true);
                } }), _jsx(CompleteModal, { open: showCompleteModal, onClose: () => setShowCompleteModal(false) })] });
};
export default ApartmentDetail;
