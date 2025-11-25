import React from 'react'
import {useSelector,useDispatch} from 'react-redux'
import { FetchUser } from '../Redux/Actions/UserAction'
import { useEffect } from 'react'
function UserComponent() {
  const {users,loading,error} = useSelector(state =>state)
    const dispatch = useDispatch()

    
    useEffect(()=>{
      dispatch(FetchUser())
    },[dispatch])
    
    console.log(users);
    
 if (loading) return <h2>Loading...</h2>;
  if (error) return <h2 style={{ color: "red" }}>{error}</h2>;

  return (
    <div>
      {users.map((val)=>(
        <h6 key={val.name}>{val.name}</h6>
      ))}
    </div>
  )
}

export default UserComponent

