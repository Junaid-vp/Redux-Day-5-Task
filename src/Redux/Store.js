import {createStore,applyMiddleware} from 'redux'
import {thunk} from'redux-thunk'
import UserReducer from '../Redux/Reducer/UserReducer'


 const store = createStore(UserReducer,applyMiddleware(thunk))

 export default store