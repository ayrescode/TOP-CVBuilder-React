import React, { useState } from 'react';
import './App.css';

function CVPersonalInfo({ name, profession, phone, email, skills }) {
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
        <div>
          {skills.map((skill) => {
            return (
              <p key={skill.id} className='skill'>
                <strong>{`${skill.skillName} `} </strong> {`${skill.skillDescription}`}
              </p>
            );
          })}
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

function SkillInput({ skillName, skillDescription, onSkillChange, onskillDescriptionChange, handleClick }) {
  return (
    <form action=''>
      <label className='input-title'>Skill</label>
      <input type='text' value={skillName} onChange={onSkillChange} />
      <label className='input-title'>Skill Description</label>
      <input type='text' value={skillDescription} onChange={onskillDescriptionChange} />
      <button onClick={handleClick}>Delete</button>
    </form>
  );
}

function App() {
  // handling the logic for the personal information part of the cv.
  const [name, setName] = useState('');
  const [profession, setProfession] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const handleNameChange = (event) => setName(event.target.value);
  const handleProfessionChange = (event) => setProfession(event.target.value);
  const handlePhoneChange = (event) => setPhone(event.target.value);
  const handleEmailChange = (event) => setEmail(event.target.value);

  // skills part logic
  const [skillArray, setSkillArray] = useState([{ id: crypto.randomUUID(), skillName: '', skillDescription: '' }]);

  const handleAddInputButton = () => {
    setSkillArray([...skillArray, { id: crypto.randomUUID(), skillName: '', skillDescription: '' }]);
  };

  const handleSkillchange = (skillId, newSkillName) => {
    setSkillArray(
      skillArray.map((skill) => {
        if (skill.id === skillId) {
          return { ...skill, skillName: newSkillName };
        }
        return skill;
      })
    );
  };
  const handleSkillDescriptionchange = (skillId, newSkillDescription) => {
    setSkillArray(
      skillArray.map((skill) => {
        if (skill.id === skillId) {
          return { ...skill, skillDescription: newSkillDescription };
        }
        return skill;
      })
    );
  };
  const handleDelete = (skillId) => {
    setSkillArray(skillArray.filter((skill) => skill.id !== skillId));
  };

  return (
    <div className='app-container'>
      <div className='sidebar'>
        <h1>Fill your information</h1>
        <div>
          <PersonalInfo name={name} profession={profession} phone={phone} email={email} onNameChange={handleNameChange} onProfessionChange={handleProfessionChange} onPhoneChange={handlePhoneChange} onEmailChange={handleEmailChange} />
        </div>
        <div className='input-container'>
          {skillArray.map((skill) => (
            <SkillInput key={skill.id} skillName={skill.skillName} skillDescription={skill.skillDescription} onSkillChange={(event) => handleSkillchange(skill.id, event.target.value)} onskillDescriptionChange={(event) => handleSkillDescriptionchange(skill.id, event.target.value)} handleClick={() => handleDelete(skill.id)} />
          ))}
          <button onClick={handleAddInputButton}>+</button>
        </div>
      </div>
      <CVPersonalInfo name={name} profession={profession} phone={phone} email={email} skills={skillArray} />
    </div>
  );
}

export default App;
