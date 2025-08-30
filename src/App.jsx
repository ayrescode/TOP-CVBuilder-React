import React, { useState } from 'react';
import './App.css';

function CVPersonalInfo({ name, profession, phone, email, skills, experience, education }) {
  return (
    <div className='resume-container'>
      <h1>This is your new Resume!</h1>
      <div className='resume '>
        <div className='printable-area'>
          <div>
            <h2>
              {name}{' '}
              <span>
                {name != '' && profession != '' ? '-' : ''} {profession}
              </span>
            </h2>
            <div className='phone-email'>
              <h4>{phone}</h4>
              <h4>{email}</h4>
            </div>
          </div>
          <div>
            <h1>{skills[0].skillName != '' ? 'Skills' : ''}</h1>
            {skills.map((skill) => {
              return (
                <p key={skill.id} className='skill'>
                  <strong>
                    {`${skill.skillName}`}
                    {skill.skillName != '' && skill.skillDescription != '' ? ':' : ''}
                  </strong>
                  {` ${skill.skillDescription}`}
                </p>
              );
            })}
          </div>
          <div>
            {experience.map((experience) => {
              return (
                <p key={experience.id} className='skill'>
                  {experience.experienceName} {experience.experienceDateFrom} {experience.experienceDateTo}
                  {experience.experienceDescription}
                </p>
              );
            })}
          </div>
          <div>
            {education.map((education) => {
              return (
                <p key={education.id} className='skill'>
                  {education.educationName} {education.course} {education.completionDate}
                </p>
              );
            })}
          </div>
        </div>
      </div>
      <button onClick={() => window.print()}>Print your new resume! </button>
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
function SkillInput({ skill, onChange, handleClick }) {
  return (
    <form action=''>
      <label className='input-title'>Skill</label>
      <input type='text' name='skillName' value={skill.skillName} onChange={onChange} />
      <label className='input-title'>Skill Description</label>
      <input type='text' name='skillDescription' value={skill.skillDescription} onChange={onChange} />
      <button onClick={handleClick}>Delete</button>
    </form>
  );
}

function ExperienceInput({ experience, onChange, handleClick }) {
  return (
    <form action=''>
      <label className='input-title'>Experience</label>
      <input type='text' name='experienceName' value={experience.experienceName} onChange={onChange} />
      <label className='input-title'>Experience Date From</label>
      <input type='date' name='experienceDateFrom' value={experience.experienceDateFrom} onChange={onChange} />
      <br />
      <label className='input-title'>Experience Date To</label>
      <input type='date' name='experienceDateTo' value={experience.experienceDateTo} onChange={onChange} />
      <br />

      <label className='input-title'>Experience Description</label>
      <input type='text' name='experienceDescription' value={experience.experienceDescription} onChange={onChange} />
      <button onClick={handleClick}>Delete</button>
    </form>
  );
}
function EducationInput({ education, onChange, handleClick }) {
  return (
    <form action=''>
      <label className='input-title'>Institution</label>
      <input type='text' name='educationName' value={education.educationName} onChange={onChange} />
      <label className='input-title'>Course </label>
      <input type='text' name='course' value={education.course} onChange={onChange} />
      <label className='input-title'>Completion Date</label>
      <input type='date' name='completionDate' value={education.completionDate} onChange={onChange} />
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

  const handleSkillchange = (skillId, name, value) => {
    setSkillArray((prevSkills) =>
      prevSkills.map((skill) => {
        if (skill.id === skillId) {
          return { ...skill, [name]: value };
        }
        return skill;
      })
    );
  };
  const handleDelete = (skillId) => {
    setSkillArray(skillArray.filter((skill) => skill.id !== skillId));
  };

  // Logic for experience camp
  const [experienceArray, setExperienceArray] = useState([{ id: crypto.randomUUID(), experienceName: '', experienceDateFrom: '', experienceDateTo: '', experienceDescription: '' }]);

  const handleExperiencechange = (experienceId, name, value) => {
    setExperienceArray((prevExperiences) =>
      prevExperiences.map((experience) => {
        if (experience.id === experienceId) {
          return { ...experience, [name]: value };
        }
        return experience;
      })
    );
  };
  const handleAddExperienceButton = () => {
    setExperienceArray([...experienceArray, { id: crypto.randomUUID(), experienceName: '', experienceDateFrom: '', experienceDateTo: '', experienceDescription: '' }]);
  };
  const handleDeleteExp = (experienceId) => {
    setExperienceArray(experienceArray.filter((experience) => experience.id !== experienceId));
  };

  // Education logic
  const [educationArray, setEducationArray] = useState([{ id: crypto.randomUUID(), educationName: '', course: '', completionDate: '' }]);

  const handleEducationchange = (educationId, name, value) => {
    setEducationArray((prevEducations) =>
      prevEducations.map((education) => {
        if (education.id === educationId) {
          return { ...education, [name]: value };
        }
        return education;
      })
    );
  };

  const handleAddEducationButton = () => {
    setEducationArray([...educationArray, { id: crypto.randomUUID(), educationName: '', course: '', completionDate: '' }]);
  };
  const handleDeleteEdu = (educationId) => {
    setEducationArray(educationArray.filter((education) => education.id !== educationId));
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
            <SkillInput key={skill.id} skill={skill} onChange={(event) => handleSkillchange(skill.id, event.target.name, event.target.value)} handleClick={() => handleDelete(skill.id)} />
          ))}
          <button onClick={handleAddInputButton}>+</button>
        </div>
        <div className='input-container'>
          {experienceArray.map((experience) => (
            <ExperienceInput key={experience.id} experience={experience} onChange={(event) => handleExperiencechange(experience.id, event.target.name, event.target.value)} handleClick={() => handleDeleteExp(experience.id)} />
          ))}

          <button onClick={handleAddExperienceButton}>+</button>
        </div>
        <div className='input-container'>
          {educationArray.map((education) => (
            <EducationInput key={education.id} education={education} onChange={(event) => handleEducationchange(education.id, event.target.name, event.target.value)} handleClick={() => handleDeleteEdu(education.id)} />
          ))}

          <button onClick={handleAddEducationButton}>+</button>
        </div>
      </div>
      <CVPersonalInfo name={name} profession={profession} phone={phone} email={email} skills={skillArray} experience={experienceArray} education={educationArray} />
    </div>
  );
}

export default App;
