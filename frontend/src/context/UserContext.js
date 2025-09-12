import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);

  useEffect(()=>{
    axios.get('http://localhost:5000/api/users')
      .then(res=> setUsers(res.data.data))
      .catch(()=> setUsers([]));
  },[]);

  const addUser = (user)=> setUsers(prev=>[...prev, {id:Date.now(),...user}]);

  return (
    <UserContext.Provider value={{ users, addUser }}>
      {children}
    </UserContext.Provider>
  );
};
