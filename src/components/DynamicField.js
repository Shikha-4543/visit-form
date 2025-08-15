import React from 'react';
import {
  TextField,
  MenuItem,
  RadioGroup,
  FormControlLabel,
  Radio
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

const DynamicField = ({ name, type, value, onChange }) => {
  const handleChange = (e) => {
    onChange(e.target.value);
  };

  if (type === 'select') {
    const selectOptions = ['Option 1', 'Option 2', 'Option 3'];
    return (
      <TextField
        fullWidth
        select
        name={name}
        value={value}
        onChange={handleChange}
      >
        {selectOptions.map((val, index) => (
          <MenuItem key={index} value={val}>
            {val}
          </MenuItem>
        ))}
      </TextField>
    );
  }

  if (type === 'radio') {
    const radioOptions=['individual', 'company']
    return (
      <RadioGroup
        row
        name={name}
        value={value}
        onChange={handleChange}
      >
        {radioOptions.map((val, index) => (
          <FormControlLabel key={index} value={val} control={<Radio />} label={val} />
        ))}
      </RadioGroup>
    );
  }

  if (type === 'date') {
    return (
      <DatePicker
        fullWidth
        value={value}
        onChange={(newVal) => onChange(newVal)}
        renderInput={(params) => (
          <TextField
            {...params}
            name={name}
          />
        )}
      />
    );
  }

  return (
    <TextField
      fullWidth
      name={name}
      type={type}
      value={value}
      onChange={handleChange}
    />
  );
};

export default DynamicField;
