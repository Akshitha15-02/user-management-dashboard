import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

export default function Dashboard(){
  const { users, addUser } = useContext(UserContext);
  const [q, setQ] = useState('');
  const [form, setForm] = useState({name:'',email:'',phone:'',company:''});

  const filtered = users.filter(u=>u.name.toLowerCase().includes(q.toLowerCase()));

  const handleSubmit = e => {
    e.preventDefault();
    if(!form.name || !form.email) return;
    addUser(form);
    setForm({name:'',email:'',phone:'',company:''});
  };

  return (
    <div>
      <input placeholder="Search..." value={q} onChange={e=>setQ(e.target.value)} />
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <button className="btn">Add</button>
      </form>
      {filtered.map(u=>(
        <div className="card" key={u.id}>
          <h3>{u.name}</h3>
          <p>{u.email}</p>
          <p>{u.phone}</p>
          <p>{u.company}</p>
          <Link to={`/users/${u.id}`}><button className="btn">View</button></Link>
        </div>
      ))}
    </div>
  );
}
