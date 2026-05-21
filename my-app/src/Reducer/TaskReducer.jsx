import { v4 as uuidv4 } from 'uuid';


export function TaskReducer(state, action)  {
    switch (action.type) {

            case 'added' : {
                const newObject = {
                    id: uuidv4(),
                    title: action.payload.title,
                    date: new Date().toLocaleDateString(), 
                    details: action.payload.details,
                    IsComplate: false,
                }
    
                const UpdatedTask = [...state, newObject]

                localStorage.setItem('Tasks', JSON.stringify(UpdatedTask))
                
                return UpdatedTask
            }

            case "deleted" : {
                const UpdatedTask = state.filter((task) => {
                    if(action.payload.id === task.id) {
                    return false
                    } else {
                    return true 
                    }
                })

                localStorage.setItem('Tasks', JSON.stringify(UpdatedTask))
                return UpdatedTask
            }

            case 'update': {

                const UpdatedTask = state.map((element) => {
                    if(element.id === action.payload.id) {
                    return {...element, title: action.payload.title , details: action.payload.details}
                    } else {
                    return element
                    }
                })

                localStorage.setItem('Tasks', JSON.stringify(UpdatedTask))

                return UpdatedTask


            }

            case 'get': {
                const DataFromLocalStorage = JSON.parse(localStorage.getItem('Tasks')) ?? [];
                
                return DataFromLocalStorage
            }

            case 'deleteAll': {
                localStorage.removeItem('Tasks')
            return []
            }

            case 'CheakClick': {
                const UpdatedTask = state.map((t) => {

                    if(action.payload.Data.id === t.id) {
                        const UpdatedTask = {
                            ...t , IsComplate: !t.IsComplate
                        }
                        return UpdatedTask
                    }
                    
                    return t

                })

                

                    localStorage.setItem('Tasks', JSON.stringify(UpdatedTask))
                return UpdatedTask
            }

            default: {
                throw Error('Unknown Action' , action.type)
            }
                
                

    }

}