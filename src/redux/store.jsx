import { configureStore } from '@reduxjs/toolkit'
import HrSectionReducer from './HrSectionSlice'

const store = configureStore({
  reducer:{
    hrSection:HrSectionReducer
  }
})

export default store
