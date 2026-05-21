import * as React from 'react';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import CheckIcon from '@mui/icons-material/Check';
    export default function AppSnackbar({open, message, handleSnackClose}) {
    


    return (
        
        <div>
        <Snackbar
            open={open}
        >

        <Stack sx={{ width: '100%' }} spacing={2}>  
            <Alert sx={{display: 'flex', alignItems: 'center'}} icon={<CheckIcon fontSize="inherit" />} variant="filled" >
            <React.Fragment>
                {message}
                <Button onClick={() => {
                    handleSnackClose()
                }} color="secondary" size="small" sx={{marginLeft: '50px'}}>
                    اغلاق
                </Button>
                <IconButton onClick={handleSnackClose}
                    size="small"
                    aria-label="close"
                    color="inherit"
                    >
                    <CloseIcon fontSize="small" />
                </IconButton>
            </React.Fragment>
                
            </Alert>
        </Stack>
        </Snackbar>
        </div>
    );
    }