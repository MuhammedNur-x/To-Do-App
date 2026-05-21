import './App.css'
import './css/card.css'
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';

import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ToggleButton from '@mui/material/ToggleButton';

// Dilog
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
// Dilog

import { useEffect, useState, useMemo, useContext} from 'react';
import Task from './Task';
import { useTost } from './Context/TostContext';
import { TaskContext } from './Context/TaskContext';

function App() {

// use state Hook

const [inputValue, SetInputValue] = useState({
            title: '',
            details: ''
      })
      const [dilogTask, setDilogTask] = useState({})
      const [showEditDilog, setShowEditDilog] = useState(false)
      // const [UpdateEditDilog, setUpdateEditDilog] = useState('')
      const [showDeleteDialog, setShowDeleteDilog] = useState(false)
      const [showDleteAllDilog, setShowDelteAllDailog] = useState(false)
      const [diplyedTaskType, setDiplyedTaskType] = useState('all');
      const {handleShowSnacBar} = useTost()
      const {TasksData , dispatch} = useContext(TaskContext)

      // ---- use state Hook ----

      
      // hadle click funciton
      function handleAddClick() {
            
            dispatch({
                  type: 'added',
                  payload: {
                        title: inputValue.title,
                        details: inputValue.details
                  }
            })
            
            SetInputValue({
                  title: '',
                  details: ''
            })
            
      }
      
      
      // ---- hadle click funciton ----

      useEffect(() => {
            dispatch({type: 'get'})
      }, [])


      const completedTask = useMemo(() => {
            return TasksData.filter((task) => {
            return task.IsComplate
      })
      }, [TasksData])


      const notCompletedTask = useMemo(() => {
            return  TasksData.filter((task) => {
            return !task.IsComplate
})
      }, [TasksData])


      let TaskToBeConpleted = TasksData;

      if(diplyedTaskType === 'notCompleted') {
            TaskToBeConpleted = notCompletedTask
      } else if (diplyedTaskType === 'completed') {
            TaskToBeConpleted = completedTask
      } else {
            TaskToBeConpleted = TasksData
      }


      function handleTaskType(e) {
            setDiplyedTaskType(e.target.value)
      }


      // dilog functions
      
      
      function openShowDeleteDialog(task) {
            setDilogTask(task)
            setShowDeleteDilog(true)
      }     

      
      function hadleCloseButton() {
            setShowDeleteDilog(false)
      }


      function handleDeleteDilog() {

      dispatch({
            type: 'deleted',
            payload: {
                  id: dilogTask.id
            }
      })

            setShowDeleteDilog(false)
      }


      // edit dialog functions
      
      
      
      function handleCloseEditDilog() {
            setShowEditDilog(false)
      }


      function handleUpdateDilog() {
            dispatch({
                  type: 'update',
                  payload: {
                        id: dilogTask.id,
                        title: dilogTask.title,
                        details: dilogTask.details
                  }
            })

            setShowEditDilog(false)

      }
      


      function handleShowEditDilog(Task) {
            setDilogTask(Task)
            setShowEditDilog(true)
      }

      // edit dialog functions

      
      // Delete All Dailog
      

      function handleCloseDeleteAll() {
            setShowDelteAllDailog(false)
      }


      function handleOpenDeleteAll() {
            setShowDelteAllDailog(true)
      }

      // Delete All Dailog

      function handleDeleteAllTasks() {
            dispatch({
                  type: 'deleteAll'
            })

            setShowDelteAllDailog(false)
      }


      // dilog functions
      
      const Tasks = TaskToBeConpleted.map((data) => {
            return <Task key={data.id} Data = {data} showDelete = {openShowDeleteDialog} EditDilog = {handleShowEditDilog} handleShowSnacBar = {handleShowSnacBar} /> 
      })


      // Card Container 


      return (

            <>
                  <Dialog  onClose={hadleCloseButton}
                              sx={{direction: 'rtl'}}
                              open={showDeleteDialog}
                              aria-labelledby="alert-dialog-title"
                              aria-describedby="alert-dialog-description">
                              <DialogTitle id="alert-dialog-title">
                              {" هل انت متاكد من حذف هذا العنصر؟"}
                              </DialogTitle>
                              <DialogContent>
                              <DialogContentText id="alert-dialog-description">
                                    لايمكنك التراجع بعد حذف العنصر !!
                              </DialogContentText>
                              </DialogContent>
                              <DialogActions>
                              <Button onClick={hadleCloseButton} >الغاء</Button>
                              <Button onClick={() => {
                                    handleShowSnacBar(`تم مسح    ( ${dilogTask.title} )  `)
                                    handleDeleteDilog()
                              }}  autoFocus>
                                    حذف
                              </Button>
                              </DialogActions>
                  </Dialog>

                  <Dialog  onClose={handleCloseDeleteAll}
                              sx={{direction: 'rtl'}}
                              open={showDleteAllDilog}
                              aria-labelledby="alert-dialog-title"
                              aria-describedby="alert-dialog-description">
                              <DialogTitle id="alert-dialog-title">
                              {" هل انت متاكد من حذف جميع العناصر؟"}
                              </DialogTitle>
                              <DialogContent>
                              <DialogContentText id="alert-dialog-description">
                                    لايمكنك التراجع بعد حذف العناصر !!
                              </DialogContentText>
                              </DialogContent>
                              <DialogActions>
                              <Button onClick={handleCloseDeleteAll} >الغاء</Button>
                              <Button onClick={() => {
                                    handleShowSnacBar(`تم مسح    ( ${dilogTask.title} )  `)
                                    handleDeleteAllTasks()
                                    handleShowSnacBar('تم مسح جميع العناصر')
                              }}  autoFocus>
                                    حذف
                              </Button>
                              </DialogActions>
                  </Dialog>

                              
                        


                  <Dialog  onClose={handleCloseEditDilog}
                        sx={{direction: 'rtl'}}
                        open={showEditDilog}
                        aria-labelledby="alert-dialog-title"
                        aria-describedby="alert-dialog-description">
                        <DialogTitle id="alert-dialog-title">
                        {" تعديل المهمه"}
                        </DialogTitle>
                        <DialogContent>
                        <TextField
                              autoFocus
                              margin="dense"
                              id="edit-title"
                              name="email"
                              label="العنوان"
                              type="email"
                              fullWidth
                              variant="standard"
                              value={dilogTask.title}
                              onChange={(event) => setDilogTask({...dilogTask, title: event.target.value})}
                        />
                        
                        <TextField
                              sx={{textAlign: 'right'}}
                              autoFocus
                              margin="dense"
                              id="edit-details"
                              name="email"
                              label="الوصف"
                              type="email"
                              fullWidth
                              variant="standard"
                              value={dilogTask.details}
                              onChange={(event) => setDilogTask({...dilogTask, details: event.target.value})}
                        />
                  </DialogContent>


                        <DialogActions>
                        <Button  onClick={handleCloseEditDilog} >الغاء</Button>
                        <Button onClick={handleUpdateDilog}  autoFocus>
                        تأكيد
                        </Button>
                        </DialogActions>
                  </Dialog>
                  
            <Container  maxWidth="md">
            <div className='CardContainer' >

                  <Card className='Card'>
                        <h1 style={{fontFamily: 'Alex', fontWeight: 'bolder',  width: 'fit-content', position: 'relative', left: '50%', transform: 'translate(-50%)', padding: '15px 80px', borderRadius: '10px'}}>قائمة المهام</h1>

                  
                        <ToggleButtonGroup
                              value={diplyedTaskType}
                              onChange={handleTaskType}
                              aria-label="device"
                              sx={{display: 'flex', justifyContent: "center", margin: "30px"}}
                              >


                              <ToggleButton value="notCompleted" aria-label="laptop">
                                    غير المنجز
                              </ToggleButton>

                              <ToggleButton value="completed" aria-label="tv">
                                    المنجز
                              </ToggleButton>

                              <ToggleButton value="all" aria-label="phone">
                                    الكل
                              </ToggleButton>

                        </ToggleButtonGroup>

                        {Tasks}


                  <Grid className = 'GridButtonField' container spacing={1} >

                        <Grid sx={{height: '55px'}}  size={4}>
                              <Button disabled = {inputValue.title === '' } onClick={() => { handleAddClick() }} sx={{width: '100%', height: '100%'}} variant="contained" color="primary">
                                    اضافه        
                              </Button>
                        </Grid>

                        <Grid  size={8}>
                              <TextField value={inputValue.title} onChange={(event) => SetInputValue({...inputValue, title: event.target.value})} sx={{width: '100%', height: '100%'}} id="task-title" label=" عنوان المهمه" variant="outlined" />
                        </Grid>

                        <Grid size={4}>
                              <Button onClick={() => {
                                    handleOpenDeleteAll()
                              }} sx={{width: '100%', height: "100%"}} variant="contained" color="error">
                                    حذف الكل
                              </Button>
                        </Grid>
                        <Grid size={8}>
                              <TextField value={inputValue.details} onChange={(event) => SetInputValue({...inputValue, details: event.target.value})} sx={{width: '100%', height: '100%'}} id="task-details" label=" تفاصيل المهمه" variant="outlined" />
                        </Grid>

                        

                  </Grid>


            </Card>
            
            </div>
            </Container>

            </>
    

      )
}

export default App
