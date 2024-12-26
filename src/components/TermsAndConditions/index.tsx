import { Box, Typography } from '@mui/material'

import termsStyles from './index.module.scss'

const TermsAndConditions = () => <Box className={termsStyles.container}>
  <Typography className={termsStyles.title}>Terms and Conditions</Typography>
  <Box className={termsStyles.panel}>
    <Typography className={termsStyles.termTitle}>1. Acceptance of Terms</Typography>
    <Typography className={termsStyles.termDescription}>By creating an account or using the dashboard, you agree to these terms and conditions, our privacy policy, and any additional guidelines or rules provided.</Typography>
  </Box>
  <Box className={termsStyles.panel}>
    <Typography className={termsStyles.termTitle}>2. User Accounts</Typography>
    <Box className={termsStyles.subTermContainer}>
      <Typography className={termsStyles.subTermTitle}>Account Responsibility</Typography>
      <Typography className={termsStyles.subTermDescription}>You are responsible for maintaining the confidentiality of your account information, including your username and password.</Typography>
    </Box>
    <Box className={termsStyles.subTermContainer}>
      <Typography className={termsStyles.subTermTitle}>Eligibility</Typography>
      <Typography className={termsStyles.subTermDescription}>You must be at least 18 years old or meet the legal age requirement in your jurisdiction to use this service.</Typography>
    </Box>
    <Box className={termsStyles.subTermContainer}>
      <Typography className={termsStyles.subTermTitle}>Account Termination</Typography>
      <Typography className={termsStyles.subTermDescription}>We reserve the right to suspend or terminate your account if you breach these terms.</Typography>
    </Box>
  </Box>
  <Box className={termsStyles.panel}>
    <Typography className={termsStyles.termTitle}>3. Use of Services</Typography>
    <Box className={termsStyles.subTermContainer}>
      <Typography className={termsStyles.subTermTitle}>Permitted Use</Typography>
      <Typography className={termsStyles.subTermDescription}>You are responsible for maintaining the confidentiality of your account information, including your username and password.</Typography>
    </Box>
    <Box className={termsStyles.subTermContainer}>
      <Typography className={termsStyles.subTermTitle}>Prohibited Activities</Typography>
      <Typography className={termsStyles.subTermDescription}>Unauthorized access or reverse engineering of the platform.</Typography>
    </Box>
  </Box>
  <Box className={termsStyles.panel}>
    <Typography className={termsStyles.termTitle}>4. Data Privacy</Typography>
    <Typography className={termsStyles.termDescription}>Your data is protected under our Privacy Policy. By using the dashboard, you consent to the collection and use of your information as outlined in the policy.</Typography>
  </Box>
  <Box className={termsStyles.panel}>
    <Typography className={termsStyles.termTitle}>5. Fees and Payments</Typography>
    <Typography className={termsStyles.termDescription}>Certain features may require payment.</Typography>
  </Box>
  <Box className={termsStyles.panel}>
    <Typography className={termsStyles.termTitle}>6. Intellectual Property</Typography>
    <Box className={termsStyles.subTermContainer}>
      <Typography className={termsStyles.subTermTitle}>Ownership</Typography>
      <Typography className={termsStyles.subTermDescription}>All content, graphics, logos, and software on the dashboard are the property of [Your Company Name] or its licensors.</Typography>
    </Box>
    <Box className={termsStyles.subTermContainer}>
      <Typography className={termsStyles.subTermTitle}>License</Typography>
      <Typography className={termsStyles.subTermDescription}>You are granted a limited, non-exclusive, and revocable license to use the dashboard as intended.</Typography>
    </Box>
  </Box>
  <Box className={termsStyles.panel}>
    <Typography className={termsStyles.termTitle}>7. Limitation of Liability</Typography>
    <Typography className={termsStyles.termDescription}>We are not liable for any direct, indirect, incidental, or consequential damages resulting from:</Typography>
    <ul className={termsStyles.lists}>
      <li className={termsStyles.listItem}>Use or inability to use the dashboard.</li>
      <li className={termsStyles.listItem}>Unauthorized access to your account.</li>
    </ul>
  </Box>
  <Box className={termsStyles.panel}>
    <Typography className={termsStyles.termTitle}>8. Modifications to Terms</Typography>
    <Typography className={termsStyles.termDescription}>We reserve the right to update these terms at any time. Changes will be communicated via the dashboard or email. Continued use after modifications constitutes acceptance of the new terms.</Typography>
  </Box>
  <Box className={termsStyles.panel}>
    <Typography className={termsStyles.termTitle}>9. Contact Us</Typography>
    <Typography className={termsStyles.termDescription}>For questions about these terms, contact us at:</Typography>
    <ul className={termsStyles.contactList}>
      <li>
        <span className={termsStyles.contactLabel}>Email:</span>
        <span className={termsStyles.contactValue}>support@example.com</span>
      </li>
      <li>
        <span className={termsStyles.contactLabel}>Phone:</span>
        <span className={termsStyles.contactValue}>+1-800-123-4567</span>
      </li>
    </ul>
  </Box>
</Box>

export default TermsAndConditions