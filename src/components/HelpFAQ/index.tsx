import { useState } from 'react'
import cx from 'classnames'
import { Box, Accordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material'
import { ExpandMore } from '@mui/icons-material'

import helpStyles from './index.module.scss'

const HelpFAQ = () => {
  const [current, setCurrent] = useState('account')
  return <Box className={helpStyles.container}>
    <Typography className={helpStyles.title}>Help/FAQ</Typography>
    <Box className={helpStyles.tabsContainer}>
      <Typography className={cx(helpStyles.tab, { [helpStyles.tabActive]: current === 'account' })} onClick={() => setCurrent('account')}>Account Management</Typography>
      <Typography className={cx(helpStyles.tab, { [helpStyles.tabActive]: current === 'security' })} onClick={() => setCurrent('security')}>Security</Typography>
      <Typography className={cx(helpStyles.tab, { [helpStyles.tabActive]: current === 'payment' })} onClick={() => setCurrent('payment')}>Payments</Typography>
      <Typography className={cx(helpStyles.tab, { [helpStyles.tabActive]: current === 'technical' })} onClick={() => setCurrent('technical')}>Technical Issues</Typography>
    </Box>
    {
      current === 'account' && <Box className={helpStyles.questionsContainer}>
        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>How do I retrieve my username?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>Steps To Retrieve Username</Typography>
            <ul className={helpStyles.listAnswers}>
              <li>From the login pae, click Forgot Credentials?</li>
              <li>Tap Retrieve Username</li>
              <li>Input Account Number</li>
              <li>Input phone number and send</li>
            </ul>
            <Typography>Your username would be sent to the registered phone number and email address on your account.</Typography>
            <Typography>If you do not have access to the phone number/ email linked to your account, please update your account information using the Change Personal Data feature under Profile.
            </Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>Can I update my account information on Access More?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>Yes, you can. To update your account information simply:</Typography>
            <ul className={helpStyles.listAnswers}>
              <li>Login to your app</li>
              <li>Click on profile</li>
              <li>Select Change Personal Data</li>
            </ul>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>How can I view all my accounts on my app?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>Kindly send us an email to assist .</Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>What do I need to open a domiciliary account?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>To open a domiciliary account, you need the following:</Typography>
            <ul className={helpStyles.listAnswers}>
              <li>A valid ID card (PVC/National ID card/Driver's SSN License/International Passport)</li>
              <li>Recent utility bill</li>
              <li>Passport photograph</li>
              <li>2 References (Current accounts)</li>
              <li>Filled foreign acceptance form</li>
            </ul>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>How can I block my account?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>How can I block my account?</Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>How can I find my BVN, SSN using the kevesta?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <ul className={helpStyles.listAnswers}>
              <li>Log into your app</li>
              <li>Select profile</li>
              <li>Click on show details under your name, a pop-up showing your details including your BVN, SSN would come up</li>
            </ul>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>Can I generate a signed Account statement on kevesta?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>To generate your account statement:</Typography>
            <ul className={helpStyles.listAnswers}>
              <li>Log into the app and select Menu</li>
              <li>Select Account</li>
              <li>Click on Signed Statement</li>
            </ul>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>How can I hide my account balance?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>To hide your account balance:</Typography>
            <ul className={helpStyles.listAnswers}>
              <li>Log into the app and select profile</li>
              <li>Hide your account balance by moving the switch button to the right.</li>
            </ul>
          </AccordionDetails>
        </Accordion>
      </Box>
    }
    {
      current === 'security' && <Box className={helpStyles.questionsContainer}>
        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>How do reset my password?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>Steps to Reset Password</Typography>
            <ul className={helpStyles.listAnswers}>
              <li>From the login page, click Forgot Credentials?</li>
              <li>Tap Reset Password</li>
              <li>Click on continue</li>
              <li>Input the new password sent via SMS and create a new password</li>
            </ul>
            <Typography>To reset your username successfully, you need to have access to the phone number/email linked
              to your account. If you do not, please update your account information using the Change
              Personal Data feature under Profile.</Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>How do I reset my transaction PIN?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>Steps to Reset PIN</Typography>
            <ul className={helpStyles.listAnswers}>
              <li>Login to your app</li>
              <li>Click on profile</li>
              <li>Click on Change/Reset PIN</li>
              <li>Tap 'Reset here'</li>
              <li>Select either the Face recognition or Debit</li>
              <li>Card details option to authenticate your request</li>
              <li>Enter the temporary PIN sent your phone.</li>
              <li>Enter your preferred PIN.</li>
            </ul>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>How can I unlock my device?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>Click on change device on the login page to unlock your device.</Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>What is a Token?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>A token is a security device (hardware / software) issued by the Bank which generates a unique
              code to authorize transactions by an account holder. Your token must always be kept safe with
              your other as transactions can be concluded with it.</Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>How do request for a Token?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>You can request for either a soft token or a hard token based on your preference.<br />
              If you prefer a hard token device, you can request for it at a cost of $3<br />
              To get a soft token, please download the Entrust Identity Guard App from your app store and call
              our Contact Centre one email, to activate of your soft token at a cost of $12</Typography>
          </AccordionDetails>
        </Accordion>
      </Box>
    }
    {
      current === 'payment' && <Box className={helpStyles.questionsContainer}>
        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>What types of transactions can I do on my kevesta app?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>Kevesta is your one stop shop for all things banking and convenience. You get to enjoy the
              following exciting features on the app and more.</Typography>
            <ul className={helpStyles.listAnswers}>
              <li>Transfers</li>
              <li>Local</li>
              <li>International (including to African countries using Access Africa)</li>
              <li>Pay Bills</li>
              <li>PHEN</li>
              <li>Cable TV (DSTV. GOTV, Star Times)</li>
              <li>Internet Subscriptions</li>
              <li>Gift Cards</li>
              <li>Trading cryptocurrency</li>
              <li>Exchange to current rate</li>
              <li>Payments for school fees</li>
              <li>Remita payments</li>
              <li>LASG payments</li>
              <li>Book Flights</li>
              <li>Buy Airtime (Local and international)</li>
              <li>Buy Data</li>
            </ul>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>What kind of bills or payments can I pay for using kevesta?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>You bank on kevesta to settle your bills and also schedule your bill payments, so you are always
              on time to make payments. You can pay the following bills conveniently on kevesta :</Typography>
            <ul className={helpStyles.listAnswers}>
              <li>PHCN</li>
              <li>Cable TV (DSTV. GOTV, Star Times)</li>
              <li>Internet Subscription</li>
              <li>Remita payments</li>
              <li>LASG payments</li>
              <li>Book Flights</li>
              <li>Link BVN</li>
              <li>Buy Airtime (Local and international)</li>
              <li>Buy Data</li>
            </ul>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>What is the fee for interbank transfers?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <ul className={helpStyles.listAnswers}>
              <li>For transfers below $200 the charge is $15</li>
              <li>For transfers between $5,000and $50,000 the charge is $37</li>
              <li>For transfers above $50,000, the charge is $63</li>
            </ul>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>What is the fee for Bills payments?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>The fee for bill payments is $15</Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>Can I request for a Card on kevesta?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>Yes, you can. To request for a card simply:</Typography>
            <ul className={helpStyles.listAnswers}>
              <li>Select Menu when you log in to the app</li>
              <li>Select Cheque & Cards</li>
              <li>Choose any of the options you would like to request for Debit, Credit or Virtual.</li>
            </ul>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>What is Quick Services?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>This feature enables you to make bill payments, mobile top-up, transfers without logging into the
              app however, only to your saved beneficiaries. The module is hosted on the login page.</Typography>
          </AccordionDetails>
        </Accordion>
      </Box>
    }
    {
      current === 'technical' && <Box className={helpStyles.questionsContainer}>
        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>How can I adjust or increase my transaction Limit on Kevesta?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>To increase your limit</Typography>
            <ul className={helpStyles.listAnswers}>
              <li>Login to your app</li>
              <li>Click on profile</li>
              <li>Select transaction limits</li>
              <li>Select upgrade now and select your desired limit</li>
            </ul>
            <Typography>You can also adjust or change your limit by selecting the Edit icon</Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>What is the daily transfer limit on kevesta?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>The maximum daily transfer limit on Access More is $50,000. If you have a corporate account
              and you wish to do more, please visit any of our branches or Contact our Center helpline to
              assist.</Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>Can l use kevesta when I travel?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>Yes, you can use your Kevesta App from any part of the world.</Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>Can I use my Kevesta app for international transfers?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>You can make your international foreign transfers on Kevesta from using the steps below:</Typography>
            <ul className={helpStyles.listAnswers}>
              <li>Log into the kevesta App and select menu</li>
              <li>Select Transfers and click on foreign currency</li>
              <li>Click on get fees and complete transaction</li>
            </ul>
            <Typography>You need a domiciliary account to use this teature.</Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>What types of self-service options are available on kevesta?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>With kevesta you have no need to visit the branch often. Below are exciting self-service options
              on kevesta you should try</Typography>
            <ul className={helpStyles.listAnswers}>
              <li>Request & Block Card</li>
              <li>Change Personal Data</li>
              <li>PIN Activation</li>
              <li>Cheque book request and management</li>
              <li>(Request, Stop & Confirm)</li>
              <li>Generate statement</li>
              <li>Link BVN</li>
              <li>Link SSN</li>
              <li>Log complaints</li>
              <li>Make Remita payments</li>
              <li>Increase your transfer limit ($50,000 max)</li>
            </ul>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>How can I personalize my kevesta App? (Change theme colour, enable biometric log in &
              transactions, enable, or disable intro Login video)</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <Typography>Kevesta is designed with features you can customize to suit your style. You can do the following
              below to customize your experience on kevesta.</Typography>
            <ul className={helpStyles.listAnswers}>
              <li>Change theme colour: You can give your app some colour by changing the app theme colour.</li>
              <li>Biometric Login/Transactions: You can log in with your fingerprint/Face ID and authorise transactions. If your device is fingerprint or Face ID enabled.</li>
              <li>Enable/Disable: The app Intro video which plays as you login.</li>
              <li>Enable/Disable: Auto Login on App start.</li>
              <li>Add Profile Picture.</li>
            </ul>
            <Typography>Log-in and select Profile to personalize your app</Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion className={helpStyles.accordion}>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls='panel1-content'
            id='panel1-header'
            className={helpStyles.accordionSummary}
          >
            <Typography className={helpStyles.question}>How can I delete a saved beneficiary?</Typography>
          </AccordionSummary>
          <AccordionDetails className={helpStyles.accordionDetails}>
            <ul className={helpStyles.listAnswers}>
              <li>Login to your Access kevesta</li>
              <li>Click on Menu</li>
              <li>Click on Beneficiaries: A list of the beneficiaries would pop up</li>
              <li>Select the beneficiary/s you want to delete or edit as applicable.</li>
            </ul>
          </AccordionDetails>
        </Accordion>
      </Box>
    }
    <Typography className={helpStyles.needHelpLabel}>Need more help?</Typography>
    <Box className={helpStyles.contactContainer}>
      <Box className={helpStyles.helpItem}>
        <img src='/assets/images/help/calling.png' width={36} height={36} className={helpStyles.contactImg}/>
        <Typography className={helpStyles.contactLabel}>Contact Support</Typography>
        <Typography className={helpStyles.contactValue}>+1-800-123-4567</Typography>
      </Box>
      <Box className={helpStyles.helpItem}>
        <img src='/assets/images/help/message.png' width={36} height={36} className={helpStyles.contactImg} />
        <Typography className={helpStyles.contactLabel}>Chat with Us</Typography>
        <Typography className={helpStyles.contactValue}>Click here to chat</Typography>
      </Box>
      <Box className={helpStyles.helpItem}>
        <img src='/assets/images/help/chat.png' width={36} height={36} className={helpStyles.contactImg} />
        <Typography className={helpStyles.contactLabel}>Email Support</Typography>
        <Typography className={helpStyles.contactValue}>support@example.com</Typography>
      </Box>
    </Box>
  </Box>
}

export default HelpFAQ