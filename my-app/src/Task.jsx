import './css/card.css'
import * as React from 'react';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import CheckIcon from '@mui/icons-material/Check';
import EditIcon from '@mui/icons-material/Edit';
import { useContext } from 'react';
import { TaskContext } from './Context/TaskContext';

export default function Task({Data, showDelete, EditDilog, handleShowSnacBar}) {
    
    const {TasksData, dispatch} = useContext(TaskContext)

    console.log(Data)

    function handleCheakClick() {
        dispatch({
            type: 'CheakClick', 
            payload: {
                Data: Data,
            }
        })
    }

    // Dilog functions section


    function handleDeleteClick() {
        showDelete(Data)
    }

    function handleShowDialog() {
        EditDilog(Data)
    }

    // Dilog functions section

    function ShowMessageSnack() {
        if(Data.IsComplate === false) {
            handleShowSnacBar(`تم انجاز العنصر  ( ${Data.title} )`)
        }
    }





    return (

        <Card className='TaskCard' >
    
            
        <Grid  container spacing={1}  className = "grid" >
        

        {/* button section */}

        <Grid size={6} sx={{display: 'flex',flexDirection: 'column', alignItems: 'center'}}>



            <Stack sx={{marginTop: '10px'}} direction="row" spacing={1} >
                <IconButton onClick={() => {
                    handleDeleteClick()
                    }}  sx={{backgroundColor: 'red'}}  className='btnEditDeleteCheak_Delete' aria-label="delete" size="medium">
                    <DeleteIcon  style={{color: 'white'}} fontSize="inherit"  />
                </IconButton>

                <IconButton   onClick={() => {handleShowDialog()}
                } sx={{backgroundColor:"white"}}  className='btnEditDeleteCheak' aria-label="delete" size="medium">
                    <EditIcon/>
                </IconButton>

                <IconButton disableRipple disableFocusRipple onClick={() => {

                    handleCheakClick()
                    ShowMessageSnack()
                    }}  className='btnEditDeleteCheak_chek' sx={{backgroundColor: Data.IsComplate  ? 'green' : 'white'}} aria-label="delete" size="medium">
                        <CheckIcon  sx={{color: 'black'}}/>
                </IconButton>

                
        </Stack>

            <Typography   variant="h5" sx={{textAlign: 'right', fontSize: '14px', paddingTop: "20px"}}  >
                    <p style={{textAlign: 'left', backgroundColor: "#657590", padding: '5px 10px', borderRadius: '5px'}}>{Data.date}</p>
            </Typography>
            
        

        </Grid>

        {/* --- button section --- */}

        {/* task section */}

        <Grid size={6}>
            <Typography  variant="h5" sx={{textAlign: 'right', textDecoration: Data.IsComplate ? 'line-through' : 'none', fontFamily: 'Alex',  fontSize: '17px'}}  >
                {Data.title}
            </Typography>
            <Typography  variant="h5" sx={{textAlign: 'right', fontSize: '14px', marginTop: '25px',textDecoration: Data.IsComplate ? 'line-through' : 'none'}}  >
                {Data.details}
            </Typography>
        </Grid>

        {/* --- task section --- */}

        </Grid>
    </Card>

    )
}