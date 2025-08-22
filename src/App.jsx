import React, { useState } from 'react';
import './App.css';

function CVPersonalInfo({ name, profession, phone, email }) {
  return (
    <div className='resume-container'>
      <h1>This is your new Resume!</h1>
      <div className='resume'>
        <h2>
          {name} <strong>-</strong> <span>{profession}</span>
        </h2>
        <div className='phone-email'>
          <h4>{phone}</h4>
          <h4>{email}</h4>
        </div>
      </div>
    </div>
  );
}

function PersonalInfo({ name, profession, phone, email, onNameChange, onProfessionChange, onPhoneChange, onEmailChange }) {
  return (
    <div className='input-container'>
      <label className='input-title'>Full Name</label>
      <input type='text' value={name} onChange={onNameChange} />
      <label className='input-title'>Profession</label>
      <input type='text' value={profession} onChange={onProfessionChange} />
      <label className='input-title'>Phone Number</label>
      <input type='text' value={phone} onChange={onPhoneChange} />
      <label className='input-title'>Email</label>
      <input type='text' value={email} onChange={onEmailChange} />
    </div>
  );
}

function App() {
  const [name, setName] = useState('');
  const [profession, setProfession] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  // const [skill, setSkill] = useState('');

  const handleNameChange = (event) => setName(event.target.value);
  const handleProfessionChange = (event) => setProfession(event.target.value);
  const handlePhoneChange = (event) => setPhone(event.target.value);
  const handleEmailChange = (event) => setEmail(event.target.value);

  // const handleSkillChange = (event) => setSkill(event.target.value);
  return (
    <div className='app-container'>
      <div className='sidebar'>
        <h1>Fill your information</h1>
        <div>
          <PersonalInfo name={name} profession={profession} phone={phone} email={email} onNameChange={handleNameChange} onProfessionChange={handleProfessionChange} onPhoneChange={handlePhoneChange} onEmailChange={handleEmailChange} />
        </div>
      </div>
      <CVPersonalInfo name={name} profession={profession} phone={phone} email={email} />
    </div>
  );
}

export default App;
