import { configureStore } from '@reduxjs/toolkit'
import ResourceReducer from './resourceSlice'

const store = configureStore({
  reducer:{
    resource:ResourceReducer
  }
})

export default store
