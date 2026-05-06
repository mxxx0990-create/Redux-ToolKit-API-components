import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { NoteState } from "../types";
import axios from "axios";

const initialState: NoteState = { items: [], status: 'idle' };




// GET - запрос
export const fetchTasks = createAsyncThunk(
    // Номи Дейтвямон
    'notes/fetchTasks',
    // Ну ай сабабе ки и Функсия проста аргументи fetchTasks мо да и async () => {...} функсия ном наметем Хами 'notes/fetchTasks'басаюш
    async () => {
        try {
            // Запрос рои мекнем
            const respons = await axios.get('http://localhost:3000/notes')
            // return-м/м ки ответ ай сервер биёяву да actiom.payload бигиремуш короче хдуш автомати хаму actiom.payload мегалта
            return respons.data
        } catch (error) {
            // В случии Сервер ответь надод хами console.log('Error', error) меброрем
            console.log('Error', error)
        }
    }
)

// Post - запрос
export const addTask = createAsyncThunk(
    // Номи Дейтвямон
    'notes/addTask',
    // Так-как user ну тока хами номи задачкаша(title) и хаму описаняша(content) пост мекна мо хами хардура title, content
    // как аргумент мегирему ай хаму input-омон рои менем
    async ({ title, content }: { title: string, content: string }) => {
       const newTask = await axios.post('http://localhost:3000/notes', {
        // title: title, - ира якумги title: ай хаму type.ts аа title, дуюмгиш ай хами аргумент
        title: title, 
        content: content
    });

       return newTask.data
    }
)