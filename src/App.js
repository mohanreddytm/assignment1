import React, { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';

const Spinner = () => (
  <div className="spinner-wrapper">
    <div className="sk-chase">
      <div className="sk-chase-dot"></div>
      <div className="sk-chase-dot"></div>
      <div className="sk-chase-dot"></div>
      <div className="sk-chase-dot"></div>
      <div className="sk-chase-dot"></div>
      <div className="sk-chase-dot"></div>
    </div>
  </div>
);

function UserCard({ user }) {
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${encodeURIComponent(user.username)}.svg?options[mood][]=happy`;
  const address = `${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`;

  return (
    <div className="card shadow-sm mb-4 user-card">
      <div className="row g-0 p-3">
        <div className="col-12 col-md-3 d-flex align-items-center justify-content-center">
          <img className="avatar" src={avatarUrl} alt={user.name} />
        </div>
        <div className="col-12 col-md-9">
          <div className="card-body pt-0 pt-md-2">
            <h3 className="card-title mb-3">{user.name}</h3>
            <dl className="row mb-0">
              <dt className="col-sm-3 col-md-2">Email:</dt>
              <dd className="col-sm-9 col-md-10">{user.email}</dd>

              <dt className="col-sm-3 col-md-2">Phone:</dt>
              <dd className="col-sm-9 col-md-10">{user.phone}</dd>

              <dt className="col-sm-3 col-md-2">Company:</dt>
              <dd className="col-sm-9 col-md-10">{user.company.name}</dd>

              <dt className="col-sm-3 col-md-2">Website:</dt>
              <dd className="col-sm-9 col-md-10"><a href={`http://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a></dd>

              <dt className="col-sm-3 col-md-2">Address:</dt>
              <dd className="col-sm-9 col-md-10">{address}</dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (!isMounted) return;
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        if (!isMounted) return;
        setError('Failed to load users');
        setLoading(false);
      });
    return () => { isMounted = false; };
  }, []);

  return (
    <div className="container py-4">
      {loading && <Spinner />}
      {error && <div className="alert alert-danger">{error}</div>}
      {!loading && !error && (
        <div>
          {users.map((u) => (
            <UserCard key={u.id} user={u} />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
