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
  const [settings, setSettings] = useState(false)

  return <Box className={sideBarStyles.sideBarContainer}>
    <SideBarItem active={location.pathname.startsWith('/dashboard')} icon='category' label='Dashboard' link='/dashboard' />
    <SideBarAccordionItem icon='chart' label='Trading & Asset' labels={['Asset Overview', 'Transaction History']} links={['/trading-asset/assets', '/trading-asset/transactions']} open={trading} onExpand={expanded => setTrading(expanded)} />
    <SideBarAccordionItem icon='money-send' label='Withdrawal' labels={['Crypto', 'Bank Accounts']} links={['/withdrawal/crypto', '/withdrawal/bank']} open={withdrawal} onExpand={expanded => setWithdrawal(expanded)} />
    <SideBarItem active={location.pathname.startsWith('/payments')} icon='wallet' label='Payments' link='/payments' />
    <SideBarItem active={location.pathname.startsWith('/booking')} icon='calendar-tick' label='Booking' link='/booking' />
    <SideBarItem active={location.pathname.startsWith('/cards')} icon='ticket' label='Cards & Tickets' link='/cards' />
    <SideBarItem active={location.pathname.startsWith('/subscriptions')} icon='receipt' label='Subscriptions' link='/subscriptions' />
    <SideBarAccordionItem icon='setting' label='Settings' labels={['Security', 'Display']} open={settings} onExpand={expanded => setSettings(expanded)} />
    <SideBarItem icon='medal-ribbon' label='Interest & Rewards' />
    <SideBarItem icon='question' label='Help & FAQ' />
    <SideBarItem icon='document' label='Terms & Conditions' />
  </Box>
}

export default SideBar