import {
  createTheme,
  ThemeProvider,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  Link,
  Checkbox,
  Chip,
} from "@mui/material";
import React from "react";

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
      ],
    },
    MuiTypography: {
      variants: [
        {
          props: { variant: "pageHeader" },
          style: () => ({
            fontWeight: 600,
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
            padding: "16px !important",
            borderRadius: "10px",
            height: "auto",
            "& .MuiChip-label": {
              display: "block",
              whiteSpace: "normal",
              padding: "0px",
            },
          }),
        },
      ],
    },
  },
});

export default theme;
