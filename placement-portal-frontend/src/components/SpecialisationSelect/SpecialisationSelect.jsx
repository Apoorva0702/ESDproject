import React, { useEffect, useState } from 'react';
import './SpecialisationSelect.css';
import { fetchSpecialisations } from '../../api/api';

export default function SpecialisationSelect({ value = [], onChange }) {

  const [options, setOptions] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchSpecialisations()
      .then(r => r.ok ? r.json() : [])
      .then(data => setOptions(Array.isArray(data) ? data : []))
      .catch(() => setOptions([]));
  }, []);

  function toggle(id) {
    if (value.includes(id)) {
      onChange(value.filter(v => v !== id));
    } else {
      onChange([...value, id]);
    }
  }

  const selectedLabels = options
    .filter(o => value.includes(o.id))
    .map(o => o.name);

  return (
    <div className="spec-select-container">
      <div className="select-box" onClick={() => setOpen(!open)}>
        {selectedLabels.length > 0
          ? selectedLabels.join(', ')
          : 'Select Specialisations...'}
        <span className="arrow">▼</span>
      </div>

      {open && (
        <div className="spec-dropdown-menu">
          {options.map(op => (
            <div
              key={op.id}
              className="spec-dropdown-item"
              onClick={() => toggle(op.id)}
            >
              <input type="checkbox" checked={value.includes(op.id)} readOnly />
              <span>{op.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
