import {
  PaperPropsVariantOverrides,
  TypographyPropsVariantOverrides,
  TextFieldPropsVariantOverrides,
  ButtonPropsVariantOverrides,
  ChipPropsVariantOverrides,
} from "@mui/material/Paper";

declare module "@mui/material/Paper" {
  interface PaperPropsVariantOverrides {
    basePaper: true;
    inputPanel: true;
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    pageHeader: true;
    inputLabel: true;
    passiveText: true;
    backText: true;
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
  }
}

declare module "@mui/material/Chip" {
  interface ChipPropsVariantOverrides {
    successMsg: true;
  }
}
