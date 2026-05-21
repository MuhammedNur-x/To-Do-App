import { createContext, useReducer } from "react";
import { TaskReducer } from "../Reducer/TaskReducer";

export const TaskContext = createContext([])



export const TaskProvider = ({children}) => {

    const [TaskDataSend, TasksDispatch] = useReducer(TaskReducer, [])


    return (
        <TaskContext.Provider value={{dispatch: TasksDispatch, TasksData: TaskDataSend}}>
            {children}
        </TaskContext.Provider>
    )
}