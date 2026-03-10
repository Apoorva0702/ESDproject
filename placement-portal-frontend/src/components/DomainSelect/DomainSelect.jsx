import React, { useEffect, useState } from 'react';
import './DomainSelect.css';
import { fetchDomains } from '../../api/api';
export default function DomainSelect({ value = [], onChange }) {
  const [options, setOptions] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchDomains()
      .then(r => r.ok ? r.json() : [])
      .then(d => {
        console.log("DOMAIN DATA RECEIVED:", d);
        setOptions(Array.isArray(d) ? d : []);
      })
      .catch(() => setOptions([]));
  }, []);

  function toggle(id) {
    const exists = value.includes(id);
    if (exists) onChange(value.filter(v => v !== id));
    else onChange([...value, id]);
  }

  const selectedLabels = options.filter(o => value.includes(o.id)).map(o => o.name || o.domain);

  return (
    <div className="domain-select-container">
      <div className="select-box" onClick={() => setOpen(!open)}>
        {selectedLabels.length > 0 ? selectedLabels.join(', ') : 'Select Domains...'}
        <span className="arrow">▼</span>
      </div>
      {open && (
        <div className="dropdown-menu">
          {options.map(op => (
            <div key={op.id} className="dropdown-item" onClick={() => toggle(op.id)}>
              <input
                type="checkbox"
                checked={value.includes(op.id)}
                readOnly
              />
              <span>{op.name}</span>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}
