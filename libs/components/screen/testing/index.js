// pages/index.js
"use client"

import React, { useState } from 'react';

export default function HomeTesting() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    handphone: '',
    password: '',
    jenis: '' // Properti jenis untuk menunjukkan tipe data
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleJenisChange = (e) => {
    setFormData({
      ...formData,
      jenis: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Send data to server
    const response = await fetch('/api/addItem', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    // Handle the response as needed
    if (response.ok) {
      console.log('Item added successfully!');
    } else {
      console.error('Failed to add item');
    }
  };

  return (
    <div>
      <h1>JSON Data Handling</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </label>
        <label>
          Email:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </label>
        <label>
          Handphone:
          <input
            type="tel"
            name="handphone"
            value={formData.handphone}
            onChange={handleChange}
          />
        </label>
        <label>
          Password:
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
        </label>
        <label>
          Jenis:
          <select name="jenis" value={formData.jenis} onChange={handleJenisChange}>
            <option value="personal">Personal</option>
            <option value="business">Business</option>
          </select>
        </label>
        <button type="submit">Add Item</button>
      </form>
    </div>
  );
}
