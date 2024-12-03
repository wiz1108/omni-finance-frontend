import { useState } from "react"
import { Box, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material"
import cx from 'classnames'

import DetailsModal from './DetailsModal'
import SummaryModal from './SummaryModal'
import CompleteModal from './CompletedModal'

import cardsStyles from './index.module.scss'
import styles from '../../styles/common.module.scss'

interface VirtualCardPropTypes {
  title: string;
  description: string;
  logo: string;
  background: string;
  onClick: () => void;
}

const VirtualCard = ({ title, description, logo, background, onClick }: VirtualCardPropTypes) => <Box className={cardsStyles.virtualCard} style={{ backgroundImage: `url(${background})` }}>
  <Typography className={cardsStyles.virtualCardTitle}>{title}</Typography>
  <Typography className={cardsStyles.virtualCardDescription}>{description}</Typography>
  <Box className={cardsStyles.purchaseBtnContainer}>
    <Button className={cardsStyles.virtualCardButton} onClick={onClick}>Purchase Now</Button>
    <img src={logo} alt='Not Found' />
  </Box>
</Box>

interface GiftCardPropTypes {
  title: string;
  description: string;
  logo: string;
  background: string;
  price: string;
  onClick: () => void;
}

const GiftCard = ({ title, description, logo, background, price, onClick }: GiftCardPropTypes) => <Box className={cardsStyles.giftCardContainer}>
  <Box className={cardsStyles.giftCardLogoContainer} style={{ backgroundColor: background }}>
    <Typography className={cardsStyles.giftCardPrice}>{price}</Typography>
    <img src={logo} alt='Not Found' className={cardsStyles.giftCardLogo} />
  </Box>
  <Typography className={cardsStyles.giftCardTitle}>{title}</Typography>
  <Typography className={cardsStyles.giftCardDescription}>{description}</Typography>
  <Button className={cardsStyles.giftCardPurchaseBtn} variant='contained' onClick={onClick}>Purchase Now</Button>
</Box>

interface EventCardPropTypes {
  title: string;
  location: string;
  image: string;
  date: string;
  price: string;
  onClick: () => void;
}

const EventCard = ({ title, location, image, date, price, onClick }: EventCardPropTypes) => <Box className={cardsStyles.eventCardContainer}>
  <Box className={cardsStyles.eventImageContainer} style={{ backgroundImage: `url(${image})` }}>
    <Box className={cardsStyles.eventPriceContainer}>
      <Typography className={cardsStyles.eventCardDate}>{date}</Typography>
      <Typography className={cardsStyles.eventCardPrice}>{price}</Typography>
    </Box>
  </Box>
  <Typography className={cardsStyles.eventCardTitle}>{title}</Typography>
  <Box className={cardsStyles.eventLocationContainer}>
    <img src='/assets/icons/location-black.png' alt='Not Found' />
    <Typography className={cardsStyles.eventLocation}>{location}</Typography>
  </Box>
  <Button className={cardsStyles.giftCardPurchaseBtn} variant='contained' onClick={onClick}>Purchase Now</Button>
</Box>

const Cards = () => {
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [showSummaryModal, setShowSummaryModal] = useState(false)
  const [showCompleteModal, setShowCompleteModal] = useState(false)

  return <Box className={cardsStyles.container}>
    <Box className={cardsStyles.titleContainer}>
      <Typography className={cardsStyles.title}>Virtual Cards</Typography>
      <Box className={cardsStyles.buttonContainer}>
        <Button variant='contained' className={cardsStyles.arrowButton}>&#706;</Button>
        <Button variant='contained' className={cardsStyles.arrowButton}>&#707;</Button>
      </Box>
    </Box>
    <Box className={cardsStyles.cardsContainer}>
      <VirtualCard title='Visa Virtual Card' description='Accepted globally for online shopping and secure payments.' logo='/assets/images/cards-tickets/visa-logo.png' background='/assets/images/cards-tickets/visa-back.png' onClick={() => setShowDetailsModal(true)} />
      <VirtualCard title='MasterCard Virtual' description='Convenient and widely accepted for your online transactions.' logo='/assets/images/cards-tickets/mastercard-logo.png' background='/assets/images/cards-tickets/mastercard-back.png' onClick={() => setShowDetailsModal(true)} />
      <VirtualCard title='Amex Virtual Card' description='Premium service with enhanced security and benefits.' logo='/assets/images/cards-tickets/amex-logo.png' background='/assets/images/cards-tickets/amex-back.png' onClick={() => setShowDetailsModal(true)} />
      <VirtualCard title='Skrill Virtual Card' description='Offers cashback on purchases and extensive fraud protection.' logo='/assets/images/cards-tickets/skrill-logo.png' background='/assets/images/cards-tickets/skrill-back.png' onClick={() => setShowDetailsModal(true)} />
    </Box>
    <Box className={cardsStyles.titleContainer}>
      <Typography className={cardsStyles.title}>Gift Cards</Typography>
      <Box className={cardsStyles.buttonContainer}>
        <Button variant='contained' className={cardsStyles.arrowButton}>&#706;</Button>
        <Button variant='contained' className={cardsStyles.arrowButton}>&#707;</Button>
      </Box>
    </Box>
    <Box className={cardsStyles.cardsContainer}>
      <GiftCard title='Amazon Gift Card' description='Perfect for shopping on Amazon. Available in multiple denominations.' logo='/assets/images/cards-tickets/amazon-logo.png' background='#232F3E' price='$15' onClick={() => setShowDetailsModal(true)} />
      <GiftCard title='Apple Gift Card' description='Accepted globally for online shopping and secure payments.' logo='/assets/images/cards-tickets/apple-logo.png' background='#000000' price='$15' onClick={() => setShowDetailsModal(true)} />
      <GiftCard title='Google Play Gift Card' description='Accepted globally for online shopping and secure payments.' logo='/assets/images/cards-tickets/google-play-logo.png' background='#202125' price='$15' onClick={() => setShowDetailsModal(true)} />
      <GiftCard title='Netflix Gift Card' description='Accepted globally for online shopping and secure payments.' logo='/assets/images/cards-tickets/netflix-logo.png' background='#000000' price='$15' onClick={() => setShowDetailsModal(true)} />
    </Box>
    <Box className={cardsStyles.titleContainer}>
      <Typography className={cardsStyles.title}>Event Tickets</Typography>
      <Box className={cardsStyles.buttonContainer}>
        <Button variant='contained' className={cardsStyles.arrowButton}>&#706;</Button>
        <Button variant='contained' className={cardsStyles.arrowButton}>&#707;</Button>
      </Box>
    </Box>
    <Box className={cx(cardsStyles.cardsContainer, styles.mb15)}>
      <EventCard title='Concerts' location='New York City, USA' image='/assets/images/cards-tickets/concert.png' date='Friday, 24 Feb 2026' price='$15' onClick={() => setShowDetailsModal(true)} />
      <EventCard title='Sports Events' location='New York City, USA' image='/assets/images/cards-tickets/sports.png' date='Friday, 24 Feb 2026' price='$15' onClick={() => setShowDetailsModal(true)} />
      <EventCard title='Theater & Shows' location='New York City, USA' image='/assets/images/cards-tickets/theater.png' date='Friday, 24 Feb 2026' price='$15' onClick={() => setShowDetailsModal(true)} />
      <EventCard title='Festivals' location='New York City, USA' image='/assets/images/cards-tickets/festival.png' date='Friday, 24 Feb 2026' price='$15' onClick={() => setShowDetailsModal(true)} />
    </Box>
    <Typography className={cardsStyles.tableTitle}>Recent Virtual Card Purchases</Typography>
    <Box className={cardsStyles.tableWrapper}>
      <TableContainer component={Paper} className={cardsStyles.tableContainer}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead className={cardsStyles.tableHeader}>
            <TableRow>
              <TableCell className={cardsStyles.tableHeaderCell}>Purchase Date</TableCell>
              <TableCell className={cardsStyles.tableHeaderCell}>Type</TableCell>
              <TableCell className={cardsStyles.tableHeaderCell}>Card</TableCell>
              <TableCell className={cardsStyles.tableHeaderCell}>Text</TableCell>
              <TableCell className={cardsStyles.tableHeaderCell}>Status</TableCell>
              <TableCell className={cx(cardsStyles.tableHeaderCell, styles.borderRightNone)}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={cardsStyles.tableCell}>
                <Box className={cardsStyles.tableDateCell}>
                  <Typography className={cardsStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={cardsStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cardsStyles.tableCell}>Virtual Card</TableCell>
              <TableCell className={cardsStyles.tableCell}>
                <Box className={cardsStyles.purchaseCard}>
                  <img src='/assets/images/payments/mastercard.png' alt='Not Found' width={40} height={28} />
                  Mastercard
                </Box>
              </TableCell>
              <TableCell className={cardsStyles.tableCell}>Visa Virtual Card, $100, Card Ending in 5678</TableCell>
              <TableCell className={cx(cardsStyles.tableCell, cardsStyles.purchaseActive)}>Active</TableCell>
              <TableCell className={cx(cardsStyles.tableCell, styles.textCenter)}>
                <Button variant='contained' className={cardsStyles.detailButton}>See Details</Button>
              </TableCell>
            </TableRow>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell className={cardsStyles.tableCell}>
                <Box className={cardsStyles.tableDateCell}>
                  <Typography className={cardsStyles.transactionDate}>Jun 24, 2024</Typography>
                  <Typography className={cardsStyles.transactionTime}>10:00 am</Typography>
                </Box>
              </TableCell>
              <TableCell className={cardsStyles.tableCell}>Virtual Card</TableCell>
              <TableCell className={cardsStyles.tableCell}>
                <Box className={cardsStyles.purchaseCard}>
                  <img src='/assets/images/payments/visa.png' alt='Not Found' width={40} height={28} />
                  Visa
                </Box>
              </TableCell>
              <TableCell className={cardsStyles.tableCell}>Visa Virtual Card, $100, Card Ending in 5678</TableCell>
              <TableCell className={cx(cardsStyles.tableCell, cardsStyles.purchaseActive)}>Active</TableCell>
              <TableCell className={cx(cardsStyles.tableCell, styles.textCenter)}>
                <Button variant='contained' className={cardsStyles.detailButton}>See Details</Button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
    <DetailsModal open={showDetailsModal} onClose={() => setShowDetailsModal(false)} onSubmit={() => {
      setShowDetailsModal(false)
      setShowSummaryModal(true)
    }} />
    <SummaryModal open={showSummaryModal} onClose={() => setShowSummaryModal(false)} onSubmit={() => {
      setShowSummaryModal(false)
      setShowCompleteModal(true)
    }} />
    <CompleteModal open={showCompleteModal} onClose={() => setShowCompleteModal(false)} />
  </Box>
}

export default Cards