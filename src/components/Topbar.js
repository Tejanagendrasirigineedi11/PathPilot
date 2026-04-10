// src/components/Topbar.js — Sticky top header showing page title and user badge
import React from 'react';

export default function Topbar({ title, user }) {
  return (
    <div className="topbar">
      <h2>{title}</h2>
      {user && <span className="user-badge">👤 {user.name}</span>}
    </div>
  );
}
