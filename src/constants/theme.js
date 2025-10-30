import { createTheme } from '@mui/material';
const theme = createTheme({
    components: {
        MuiCheckbox: {
            styleOverrides: {
                root: {
                    color: 'black',
                    borderRadius: '4px',
                    '&.Mui-checked': {
                        color: 'black',
                    },
                },
            },
        },
        // MuiOutlinedInput: {
        //   styleOverrides: {
        //     root: {
        //       borderRadius: '24px',
        //       height: '48px',
        //     },
        //   },
        // },
    },
});
export default theme;
