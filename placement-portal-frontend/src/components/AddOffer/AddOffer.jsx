import React, { useEffect, useState } from 'react';
import './AddOffer.css';
import DomainSelect from '../DomainSelect/DomainSelect';
import SpecialisationSelect from '../SpecialisationSelect/SpecialisationSelect';
import { fetchGrades, createPlacement } from '../../api/api';
import { useNavigate } from 'react-router-dom';

export default function AddOffer() {
  const [org, setOrg] = useState(''); const [profile, setProfile] = useState(''); const [intake, setIntake] = useState('');
  const [domainIds, setDomainIds] = useState([]); const [specIds, setSpecIds] = useState([]); const [grades, setGrades] = useState([]); const [gradeSel, setGradeSel] = useState('');
  const [msg, setMsg] = useState('');
  const nav = useNavigate();

  useEffect(() => { fetchGrades().then(r => r.ok ? r.json() : []).then(d => setGrades(d)).catch(() => setGrades([])) }, []);

  async function submit(e) {
    e.preventDefault(); setMsg('');
    if (domainIds.length === 0 && specIds.length === 0) { setMsg('Please select domain or specialisation'); return; }
    const payload = {
      companyName: org,
      profileDescription: profile,
      maxIntake: intake ? parseInt(intake, 10) : null,
      minGrade: gradeSel ? parseFloat(gradeSel) : null,
      specialisationIds: specIds,
      domainIds: domainIds
    };
    try {
      const res = await createPlacement(payload);
      if (res.ok) {
        setMsg('Offer created successfully');
        setTimeout(() => nav('/view-offers'), 1000);
      } else {
        const text = await res.text();
        setMsg('Create failed: ' + text);
      }
    } catch (err) {
      setMsg('Network error');
    }
  }

  return (
    <div className="add-wrap">
      <div className="add-card">
        <h2>Create Placement Offer</h2>
        <form onSubmit={submit} className="add-form">
          <label>Organization<input value={org} onChange={e => setOrg(e.target.value)} required /></label>
          <label>Profile<textarea value={profile} onChange={e => setProfile(e.target.value)} required /></label>
          <div className="row">
            <label>Intake<input type="number" min="1" required value={intake} onChange={e => setIntake(e.target.value)} /></label>
            <label>Minimum CGPA
              <select value={gradeSel} onChange={e => setGradeSel(e.target.value)}>
                <option value="">NONE</option>
                {grades.map((g) => (
                  <option key={g.id} value={g.gradeValue}>
                    {g.gradeValue}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="selectors">
            <div className="col"><h4>Domains</h4><DomainSelect value={domainIds} onChange={setDomainIds} /></div>
            <div className="col"><h4>Specialisations</h4><SpecialisationSelect value={specIds} onChange={setSpecIds} /></div>
          </div>
          <div className="actions">
            <button className="btn primary" type="submit">Create Offer</button>
            <button className="btn ghost" type="button" onClick={() => nav('/dashboard')}>Back to Dashboard</button>
          </div>
          {msg && <div className="msg">{msg}</div>}
        </form>
      </div>
    </div>
  );
}
