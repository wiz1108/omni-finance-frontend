import { createTheme } from "@mui/material";

const theme = createTheme({
  components: {
    MuiPaper: {
      variants: [
        {
          props: { variant: "basePaper" },
          style: () => ({
            backgroundColor: "#FFFFFF",
            width: "1080px",
            marginRight: "0px",
            marginLeft: "auto",
            padding: "160px",
            minHeight: "100vh",
            [theme.breakpoints.up("sm")]: {
              width: "100%",
            },
            [theme.breakpoints.up("md")]: {
              width: "720px",
            },
            [theme.breakpoints.up("lg")]: {
              width: "960px",
            },
          }),
        },
        {
          props: { variant: "inputPanel" },
          style: () => ({
            width: "480px",
            display: "flex",
            flexDirection: "column",
          }),
        },
        {
          props: { variant: "accountCompletePanel" },
          style: () => ({
            width: "692px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }),
        },
        {
          props: { variant: "accountCompletePaper" },
          style: () => ({
            width: "972px",
            height: "fit-content",
            backgroundColor: "#FFFFFF",
            padding: "80px 140px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginLeft: "auto",
            marginRight: "auto",
            marginTop: "160px",
          }),
        },
      ],
    },
    MuiTypography: {
      variants: [
        {
          props: { variant: "authPageHeader" },
          style: () => ({
            fontWeight: 500,
            fontSize: "32px",
            color: "#090914",
          }),
        },
        {
          props: { variant: "inputLabel" },
          style: () => ({
            fontWeight: 500,
            fontSize: "16px",
            color: "#48484D",
          }),
        },
        {
          props: { variant: "passiveText" },
          style: () => ({
            fontWeight: 400,
            fontSize: "16px",
            textAlign: "center",
            color: "#8E8F96",
          }),
        },
        {
          props: { variant: "backText" },
          style: () => ({
            fontWeight: 400,
            fontSize: "16px",
            color: "#090914",
            textDecoration: "none",
          }),
        },
        {
          props: { variant: "skipText" },
          style: () => ({
            fontWeight: 400,
            fontSize: "16px",
            color: "#48484D",
            textDecoration: "none",
          }),
        },
        {
          props: { variant: "authNote" },
          style: () => ({
            fontWeight: 400,
            fontSize: "20px",
            color: "#090914",
          }),
        },
        {
          props: { variant: "tfaLabel" },
          style: () => ({
            fontWeight: 500,
            fontSize: "18px",
            color: "#090914",
          }),
        },
        {
          props: { variant: "tfaDescription" },
          style: () => ({
            fontWeight: 400,
            fontSize: "16px",
            color: "#8E8F96",
          }),
        },
        {
          props: { variant: "sendCodeDescription" },
          style: () => ({
            color: "#48484d !important",
            fontWeight: 400,
            fontSize: "14px",
          }),
        },
        {
          props: { variant: "accountCompleteDescription" },
          style: () => ({
            color: "#48484d !important",
            fontWeight: 400,
            fontSize: "16px",
            textAlign: "center",
          }),
        },
        {
          props: { variant: "pageHeader" },
          style: () => ({
            fontWeight: 500,
            fontSize: "28px",
            color: "#090914",
          }),
        },
        {
          props: { variant: "totalCryptoValue" },
          style: () => ({
            fontWeight: 500,
            fontSize: "24px",
            color: "#48484d",
          }),
        },
        {
          props: { variant: "totalValueNumber" },
          style: () => ({
            fontWeight: 600,
            fontSize: "40px",
            color: "#090914",
          }),
        },
        {
          props: { variant: "weekCoinName" },
          style: () => ({
            fontWeight: 500,
            fontSize: "20px",
            color: "#48484D",
          }),
        },
        {
          props: { variant: "coinPrice" },
          style: () => ({
            fontWeight: 600,
            fontSize: "22px",
            color: "#090914",
          }),
        },
        {
          props: { variant: "keySectionTitle" },
          style: () => ({
            fontWeight: 500,
            fontSize: "20px",
            color: "#090914",
          }),
        },
        {
          props: { variant: "keySectionDescription" },
          style: () => ({
            fontWeight: 400,
            fontSize: "18px",
            color: "#48484d",
          }),
        },
      ],
    },
    MuiButton: {
      variants: [
        {
          props: { variant: "btnPrimary" },
          style: () => ({
            width: "100%",
            height: "48px",
            borderRadius: "24px",
            backgroundColor: "#2C73FF",
            fontWeight: 500,
            fontSize: "16px",
            color: "white",
            textTransform: "none",
            "&.Mui-disabled": {
              backgroundColor: "#F2F2F2",
              color: "#48484D",
            },
          }),
        },
        {
          props: { variant: "btnLight" },
          style: () => ({
            width: "100%",
            height: "48px",
            borderRadius: "24px",
            backgroundColor: "#2C73FF1A",
            fontWeight: 500,
            fontSize: "16px",
            color: "#2C73FF",
            textTransform: "none",
          }),
        },
        {
          props: { variant: "keySectionAction" },
          style: () => ({
            color: "#2c7eff",
            backgroundColor: "#2c7eff20",
            borderRadius: "8px",
            padding: "12px 16px",
            fontWeight: 500,
            fontSize: "16px",
            lineHeight: "16px",
            width: "fit-content",
            textDecoration: "none !important",
          }),
        },
      ],
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: "black",
          borderRadius: "4px",
          "&.Mui-checked": {
            color: "black",
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: "24px",
          height: "48px",
        },
      },
    },
    MuiChip: {
      variants: [
        {
          props: { variant: "successMsg" },
          style: () => ({
            backgroundColor: "#34B86D1A",
            color: "#34B86D",
            fontWeight: 400,
            fontSize: "16px",
            lineHeight: "22px",
            padding: "2px 10px",
            borderRadius: "10px",
            height: "auto",
            "& .MuiChip-label": {
              display: "block",
              whiteSpace: "normal",
              padding: "0px",
            },
          }),
        },
        {
          props: { variant: "warningMsg" },
          style: () => ({
            backgroundColor: "#FFD80D1A",
            color: "#FFBA00",
            fontWeight: 400,
            fontSize: "14px",
            lineHeight: "21px",
            borderRadius: "10px",
            padding: "2px 10px",
            height: "auto",
            "& .MuiChip-label": {
              display: "block",
              whiteSpace: "normal",
              padding: "0px",
            },
          }),
        },
        {
          props: { variant: "biometricSuccess" },
          style: () => ({
            height: "24px",
            backgroundColor: "#34B86D1A",
            color: "#34B86D",
            fontWeight: 400,
            fontSize: "14px",
            lineHeight: "21px",
            borderRadius: "10px",
            padding: "2px 10px",
            "& .MuiChip-label": {
              display: "block",
              whiteSpace: "normal",
              padding: "0px",
            },
          }),
        },
        {
          props: { variant: "apr" },
          style: () => ({
            borderRadius: "4px !important",
            padding: "4px 4px 4px 4px",
            backgroundColor: "#34B86D",
            color: "#FFFFFF",
            fontSize: "12px",
            fontWeight: 500,
            lineHeight: "16px",
            height: "24px",
            "& .MuiChip-label": {
              padding: "0px",
            },
          }),
        },
        {
          props: { variant: "negApr" },
          style: () => ({
            borderRadius: "4px !important",
            padding: "4px 4px 4px 4px",
            backgroundColor: "#FA5014",
            color: "#FFFFFF",
            fontSize: "12px",
            fontWeight: 500,
            lineHeight: "16px",
            height: "24px",
            "& .MuiChip-label": {
              padding: "0px",
            },
          }),
        },
      ],
    },
  },
});

export default theme;
