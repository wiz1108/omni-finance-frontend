import { useState } from "react"
import { useLocation } from "react-router-dom"
import { Box } from "@mui/material"

import SideBarItem from "./SideBarItem"
import SideBarAccordionItem from "./SideBarAccordionItem"

import sideBarStyles from './index.module.scss'

const SideBar = () => {
  const location = useLocation()
  const [trading, setTrading] = useState(location.pathname.startsWith('/trading-asset'))
  const [withdrawal, setWithdrawal] = useState(location.pathname.startsWith('/withdrawal'))
  const [cards, setCards] = useState(false)
  const [settings, setSettings] = useState(false)
  const [current, setCurrent] = useState('')



  return <Box className={sideBarStyles.sideBarContainer}>
    <SideBarItem active={location.pathname.startsWith('/dashboard')} icon='category' label='Dashboard' link='/dashboard' onClick={() => setCurrent('dashboard')} />
    <SideBarAccordionItem icon='chart' label='Trading & Asset' labels={['Asset Overview', 'Transaction History']} links={['/trading-asset/assets', '/trading-asset/transactions']} open={trading} onExpand={expanded => setTrading(expanded)} />
    <SideBarAccordionItem icon='money-send' label='Withdrawal' labels={['Crypto', 'Bank Accounts']} links={['/withdrawal/crypto', '/withdrawal/bank']} open={withdrawal} onExpand={expanded => setWithdrawal(expanded)} />
    <SideBarItem active={location.pathname.startsWith('/payments')} icon='wallet' label='Payments' link='/payments' onClick={() => setCurrent('payments')} />
    <SideBarItem active={location.pathname.startsWith('/booking')} icon='calendar-tick' label='Booking' link='/booking' onClick={() => setCurrent('calendar-tick')} />
    <SideBarAccordionItem icon='ticket' label='Cards & Tickets' labels={['Virtual Cards', 'Gift Cards', 'Event Tickets']} open={cards} onExpand={expanded => setCards(expanded)} />
    <SideBarItem active={current === 'receipt'} icon='receipt' label='Subscriptions' onClick={() => setCurrent('receipt')} />
    <SideBarAccordionItem icon='setting' label='Settings' labels={['Security', 'Display']} open={settings} onExpand={expanded => setSettings(expanded)} />
    <SideBarItem active={current === 'medal-ribbon'} icon='medal-ribbon' label='Interest & Rewards' onClick={() => setCurrent('medal-ribbon')} />
    <SideBarItem active={current === 'question'} icon='question' label='Help & FAQ' onClick={() => setCurrent('question')} />
    <SideBarItem active={current === 'document'} icon='document' label='Terms & Conditions' onClick={() => setCurrent('document')} />
  </Box>
}

export default SideBar