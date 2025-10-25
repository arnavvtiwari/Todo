import {createSlice} from "@reduxjs/toolkit"

const initialState = {
    tasks: []
}
const taskSlice = createSlice({
    name: "tasks",
    initialState,
    reducers:{
        setTask:(state, action)=>{
            state.task = action.payload
        },
        addTask:(state, action)=>{
            state.tasks.push(action.payload)
        },
        removeTask:(state, action)=>{
            state.task = state.tasks.filter(t => t.id !== action.payload)
        }
    }
})

export const {setTask, addTask, removeTask} = taskSlice.actions
export default taskSlice.reducer
