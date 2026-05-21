import { createContext, useState , useContext} from "react";
import AppSnackbar from "./Snackbar";


const TostContext = createContext([])

export const useTost = () => {
    return useContext(TostContext)
}

export const TostProvider = ({children}) => {


    const [open, setOpen] = useState(false);
    const [SnacBarText, setSnackBarText] = useState('تم انجاز المهمه')

    function handleShowSnacBar(message) {
            setOpen(true)
            setSnackBarText(message)
            setTimeout(() => {
                setOpen(false)
            }, 2000);

    }

    function handleSnackClose() {
            setOpen(false)
    }

    return (
        <TostContext.Provider value={{handleShowSnacBar}}>
            <AppSnackbar open = {open} message = {SnacBarText} handleSnackClose = {handleSnackClose}/>
            {children}
        </TostContext.Provider>
    )
}

