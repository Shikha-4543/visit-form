import React, { useState } from 'react';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import DynamicField from './components/DynamicField';

const labelStyle = { display: 'inline-block', minWidth: '150px' };
const rowStyle = { display: 'flex', alignItems: 'center', gap: '10px' };

const App = () => {
  const [data, setData] = useState({
    companyType: '',
    companyName: '',
    numberOfVisitors: '',
    visiteeName: '',
    department: '',
    fromDate: null,
    toDate: null,
    reason: '',
  });

  const handleChange = (field) => (value) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(data);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto', backgroundColor: '#fff' }}>
        <h2>Dubai Police Visit Request</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/*  Company or Individual */}
          <div style={rowStyle}>
            <label style={labelStyle}>Company / Individual</label>
            <DynamicField
              name="companyType"
              type="radio"
              value={data.companyType}
              onChange={handleChange('companyType')}
            />
          </div>

          {/* Conditional rendering  */}
          {data.companyType === 'company' && (
            <>
            <h2>Company details</h2>

              <div style={rowStyle}>
                <label style={labelStyle}>Company Name</label>
                <DynamicField
                  name="companyName"
                  type="text"
                  value={data.companyName}
                  onChange={handleChange('companyName')}
                />
              </div>
              <div style={rowStyle}>
                <label style={labelStyle}>Number of Visitors</label>
                <DynamicField
                  name="numberOfVisitors"
                  type="text"
                  value={data.numberOfVisitors}
                  onChange={handleChange('numberOfVisitors')}
                />
              </div>
            </>
          )}
          {/* Visitee Name */}
          <div style={rowStyle}>
            <label style={labelStyle}>Visitee Name</label>
            <DynamicField
              name="visiteeName"
              type="text"
              value={data.visiteeName}
              onChange={handleChange('visiteeName')}
            />
          </div>
          {/* Departments */}
          <div style={rowStyle}>
            <label style={labelStyle}>Department Name</label>
            <DynamicField
              name="department"
              type="select"
              value={data.department}
              onChange={handleChange('department')}
            />
          </div>
          {/* Visit Dates */}
          <div style={rowStyle}>
            <label style={labelStyle}>Visit Date</label>
            <DynamicField
              name="fromDate"
              type="date"
              value={data.fromDate}
              onChange={handleChange('fromDate')}
            />
            <DynamicField
              name="toDate"
              type="date"
              value={data.toDate}
              onChange={handleChange('toDate')}
            />
          </div>
          {/* Reason */}
          <div style={rowStyle}>
            <label style={labelStyle}>Visit Reason</label>
            <DynamicField
              name="reason"
              type="text"
              value={data.reason}
              onChange={handleChange('reason')}
            />
          </div>

          <button type="submit"
            style={{ padding: '10px', marginTop: '10px', backgroundColor: '#1976d2', color: '#fff', border: 'none', borderRadius: '4px' }}          >
            Submit
          </button>
        </form>
      </div>
    </LocalizationProvider>
  );
};

export default App;
