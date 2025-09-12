import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

export default function UserDetails(){
  const { id } = useParams();
  const { users } = useContext(UserContext);
  const user = users.find(u=>String(u.id)===id);

  if(!user) return <p>User not found</p>;

  return (
    <div className="card">
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Company: {user.company}</p>
    </div>
  );
}
