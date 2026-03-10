import React, { useEffect, useState } from 'react';
import './UpdateOffer.css';
import { useParams, useNavigate } from 'react-router-dom';
import { getOfferById, fetchDomains, fetchSpecialisations, fetchGrades, updatePlacement } from '../../api/api';
import DomainSelect from '../DomainSelect/DomainSelect';
import SpecialisationSelect from '../SpecialisationSelect/SpecialisationSelect';

export default function UpdateOffer() {
  const { id } = useParams(); const nav = useNavigate();
  const [loading, setLoading] = useState(true); const [offer, setOffer] = useState(null);
  const [domains, setDomains] = useState([]); const [specs, setSpecs] = useState([]); const [grades, setGrades] = useState([]);
  const [organization, setOrganization] = useState(''); const [profile, setProfile] = useState(''); const [intake, setIntake] = useState('');
  const [domainIds, setDomainIds] = useState([]); const [specIds, setSpecIds] = useState([]); const [minGrade, setMinGrade] = useState('');

  useEffect(() => {
    Promise.all([
      fetchDomains().then(r => r.ok ? r.json() : []),
      fetchSpecialisations().then(r => r.ok ? r.json() : []),
      fetchGrades().then(r => r.ok ? r.json() : []),
      getOfferById(id).then(r => r.ok ? r.json() : null)
    ]).then(([d, s, g, o]) => {
      setDomains(Array.isArray(d) ? d : []); setSpecs(Array.isArray(s) ? s : []); setGrades(Array.isArray(g) ? g : []);
      if (o) {
        setOffer(o);
        setOrganization(o.companyName || '');
        setProfile(o.profileDescription || '');
        setIntake(o.maxIntake || '');
        setMinGrade(o.minGrade || '');

        setDomainIds(o.domainIds || []);
        setSpecIds(o.specialisationIds || []);
      }
      setLoading(false);
    }).catch(err => { console.error(err); setLoading(false); });
  }, [id]);

  async function submit(e) {
    e.preventDefault();
    const payload = {
      id: id,
      companyName: organization,
      profileDescription: profile,
      maxIntake: intake ? parseInt(intake, 10) : null,
      minGrade: minGrade ? parseFloat(minGrade) : null,
      specialisationIds: specIds,
      domainIds: domainIds
    };
    try {
      const res = await updatePlacement(payload);
      if (res.ok) { nav('/view-offers'); } else { const text = await res.text(); alert('Update failed: ' + text); }
    } catch (err) { console.error(err); alert('Network error during update'); }
  }

  if (loading) return <div style={{ padding: 20 }}>Loading...</div>;
  if (!offer) return <div style={{ padding: 20 }}>Offer not found</div>;

  return (
    <div className="update-wrap">
      <h2>Edit Offer</h2>
      <form onSubmit={submit} className="offer-form">
        <label>Organization<input value={organization} onChange={e => setOrganization(e.target.value)} required /></label>
        <label>Profile<textarea value={profile} onChange={e => setProfile(e.target.value)} required /></label>
        <div className="row">
          <label>Intake<input type="number" value={intake} required onChange={e => setIntake(e.target.value)} /></label>
          <label>Minimum CGPA
            <select value={minGrade} onChange={e => setMinGrade(e.target.value)}>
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
        <div className="actions"><button className="btn primary" type="submit">Update Offer</button><button className="btn ghost" type="button" onClick={() => nav('/view-offers')}>Cancel</button></div>
      </form>
    </div>
  );
}
