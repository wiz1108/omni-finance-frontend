import { useState } from "react"
import { Box } from "@mui/material"

import SideBarItem from "./SideBarItem"
import SideBarAccordionItem from "./SideBarAccorditionItem"

import sideBarStyles from './index.module.scss'

const SideBar = () => {
  const [trading, setTrading] = useState(false)
  const [withdrawal, setWithdrawal] = useState(false)
  const [cards, setCards] = useState(false)
  const [settings, setSettings] = useState(false)
  const [current, setCurrent] = useState('')

  return <Box className={sideBarStyles.sideBarContainer}>
    <SideBarItem active={current === 'dashboard'} icon='category' label='Dashboard' link='/dashboard' onClick={() => setCurrent('dashboard')} />
    <SideBarAccordionItem icon='chart' label='Trading & Asset' labels={['Asset Overview', 'Transaction History']} links={['/trading-asset/assets', '/trading-asset/transactions']} open={trading} onExpand={expanded => setTrading(expanded)} />
    <SideBarAccordionItem icon='money-send' label='Withdrawal' labels={['Crypto', 'Bank Accounts']} links={['/withdrawal/crypto', '/withdrawal/bank']} open={withdrawal} onExpand={expanded => setWithdrawal(expanded)} />
    <SideBarItem active={current === 'wallet'} icon='wallet' label='Payments' onClick={() => setCurrent('wallet')} />
    <SideBarItem active={current === 'calendar-tick'} icon='calendar-tick' label='Booking' onClick={() => setCurrent('calendar-tick')} />
    <SideBarAccordionItem icon='ticket' label='Cards & Tickets' labels={['Virtual Cards', 'Gift Cards', 'Event Tickets']} open={cards} onExpand={expanded => setCards(expanded)} />
    <SideBarItem active={current === 'receipt'} icon='receipt' label='Subscriptions' onClick={() => setCurrent('receipt')} />
    <SideBarAccordionItem icon='setting' label='Settings' labels={['Security', 'Display']} open={settings} onExpand={expanded => setSettings(expanded)} />
    <SideBarItem active={current === 'medal-ribbon'} icon='medal-ribbon' label='Interest & Rewards' onClick={() => setCurrent('medal-ribbon')} />
    <SideBarItem active={current === 'question'} icon='question' label='Help & FAQ' onClick={() => setCurrent('question')} />
    <SideBarItem active={current === 'document'} icon='document' label='Terms & Conditions' onClick={() => setCurrent('document')} />
  </Box>
}

export default SideBar