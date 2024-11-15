import {
  PaperPropsVariantOverrides,
  TypographyPropsVariantOverrides,
  TextFieldPropsVariantOverrides,
  ButtonPropsVariantOverrides,
  ChipPropsVariantOverrides,
  TabsPropsVariantOverrides,
} from "@mui/material/Paper";
import "@mui/material/styles";

declare module "@mui/material/Paper" {
  interface PaperPropsVariantOverrides {
    basePaper: true;
    inputPanel: true;
    accountCompletePaper: true;
    accountCompletePanel: true;
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    authPageHeader: true;
    inputLabel: true;
    passiveText: true;
    backText: true;
    skipText: true;
    authNote: true;
    tfaLabel: true;
    tfaDescription: true;
    sendCodeDescription: true;
    accountCompleteDescription: true;
    pageHeader: true;
    totalCryptoValue: true;
    totalValueNumber: true;
    coinPrice: true;
    weekCoinName: true;
    keySectionTitle: true;
    keySectionDescription: true;
  }
}

declare module "@mui/material/TextField" {
  interface TextFieldPropsVariantOverrides {
    normalInput: true;
  }
}

declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    btnPrimary: true;
    btnLight: true;
    keySectionAction: true;
  }
}

declare module "@mui/material/Chip" {
  interface ChipPropsVariantOverrides {
    successMsg: true;
    warningMsg: true;
    biometricSuccess: true;
    apr: true;
    negApr: true;
  }
}
