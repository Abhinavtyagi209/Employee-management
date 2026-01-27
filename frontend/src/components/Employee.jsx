import React, { useState } from 'react';

const EmployeeManagement = () => {
  const [activeTab, setActiveTab] = useState('tasks');
  const [profileImage,setProfileImage]=useState(null); 
  function setProfileImage1(url3){
    const res = axios.post("http://Localhost:3000/upload", {
      image: profileImage ,}    
    ).then((response) => {
      alert("Image uploaded successfully");
    } ).catch((error) => {      
      alert("Error occurred while uploading image");  
    }); 
  }    
  const renderContent = () => {
    switch (activeTab) { 
      case 'tasks':
        return (
          <div style={{ padding: '20px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)', margin: '20px' }}>
            <h3 style={{ color: '#007bff', marginBottom: '10px' }}>Task Management</h3>
            <p style={{ marginBottom: '15px', color: '#666' }}>Assign, track, and manage employee tasks here.</p>
            {/* Add task-related components, e.g., a list of tasks */}
            <ul style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
              <li>Task 1: Complete project report</li>
              <li>Task 2: Attend team meeting</li>
              <li>Task 3: Review code changes</li>
            </ul>
          </div>
        );
      case 'payments':
        return (
          <div style={{ padding: '20px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)', margin: '20px' }}>
            <h3 style={{ color: '#007bff', marginBottom: '10px' }}>Payment Management</h3>
            <p style={{ marginBottom: '15px', color: '#666' }}>Handle salaries, bonuses, and payment records.</p>
            {/* Add payment-related components, e.g., a table of payments */}
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                 <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left', backgroundColor: '#f2f2f2' }}>Employee</th>
                  <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left', backgroundColor: '#f2f2f2' }}>Salary</th>
                  <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left', backgroundColor: '#f2f2f2' }}>Bonus</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>John Doe</td>
                  <td style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>$5000</td>
                  <td style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>$500</td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Jane Smith</td>
                  <td style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>$5500</td>
                  <td style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>$600</td>
                </tr>
              </tbody>
            </table>
          </div>
        );
      case 'details':
        return (
          <div style={{ padding: '20px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)', margin: '20px' }}>
            <h3 style={{ color: '#007bff', marginBottom: '10px' }}>Employee Details</h3>
            <p style={{ marginBottom: '15px', color: '#666' }}>View and edit detailed employee information.</p>
            {/* Add details-related components, e.g., a form or profile view */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <img src="https://via.placeholder.com/100" alt="Employee" style={{ borderRadius: '50%', marginRight: '15px' }} />
              <div>
                <h4 style={{ margin: '0', color: '#333' }}>John Doe</h4>
                <p style={{ margin: '5px 0', color: '#666' }}>Position: Software Engineer</p>
                <p style={{ margin: '5px 0', color: '#666' }}>Email: john.doe@example.com</p>
                <p style={{ margin: '5px 0', color: '#666' }}>Phone: (123) 456-7890</p>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div style={{ width: '100vw', height: '100vh', fontFamily: "'Arial', sans-serif", backgroundColor: '#f9f9f9', overflow: 'auto' }}>
      <h2 style={{ textAlign: 'center', color: '#333', margin: '20px 0' }}>Employee Management</h2>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
        <button 
          style={{ 
            backgroundColor: activeTab === 'tasks' ? '#007bff' : '#e0e0e0', 
            color: activeTab === 'tasks' ? 'white' : 'black', 
            border: 'none', 
            padding: '10px 20px', 
            margin: '0 5px', 
            cursor: 'pointer', 
            borderRadius: '5px', 
            transition: 'background-color 0.3s ease', 
            fontSize: '16px' 
          }} 
          onClick={() => setActiveTab('tasks')}
        >
          Tasks
        </button>
        <button 
          style={{ 
            backgroundColor: activeTab === 'payments' ? '#007bff' : '#e0e0e0', 
            color: activeTab === 'payments' ? 'white' : 'black', 
            border: 'none', 
            padding: '10px 20px', 
            margin: '0 5px', 
            cursor: 'pointer', 
            borderRadius: '5px', 
            transition: 'background-color 0.3s ease', 
            fontSize: '16px' 
          }} 
          onClick={() => setActiveTab('payments')}
        >
          Payments
        </button>
        <button 
          style={{ 
            backgroundColor: activeTab === 'details' ? '#007bff' : '#e0e0e0', 
            color: activeTab === 'details' ? 'white' : 'black', 
            border: 'none', 
            padding: '10px 20px', 
            margin: '0 5px', 
            cursor: 'pointer', 
            borderRadius: '5px', 
            transition: 'background-color 0.3s ease', 
            fontSize: '16px' 
          }} 
          onClick={() => setActiveTab('details')}
        >
          More Details
        </button>
      </div>
      {renderContent()}
      <form action="/upload" method="POST" enctype="multipart/form-data">
  <input type="text" name="name" />
  <input type="file" value={profileImage} name="image" onChange={(e)=>{
         setProfileImage(e.target.value);
  }} />
  <button type="button"  onClick={()=>{
    setProfileImage1();  
  }}>Upload</button>
</form>
    </div>
  );
};

export default EmployeeManagement;