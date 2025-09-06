import { configureStore } from "@reduxjs/toolkit";
import themeSlice from "./reducers/themeSlice"


const store = configureStore({
    reducer: {
        // add all your reducer slide here 
        theme: themeSlice,
    }
})

export default store