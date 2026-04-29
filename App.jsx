import React, { useState } from 'react';
import axios from 'axios'; // 1. Import Axios

const AddEmployee = () => {
  const initialState = {
    number: '',
    first_name: '',
    last_name: '',
    address: '',
    position: '',
    telephone: '',
    gender: '',
    hired_date: '',
    department: '',
  };

  const [employee, setEmployee] = useState(initialState);

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  // 2. Updated handleSubmit with Axios logic
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Sending data to backend:", employee);

    try {
      // Axios handles JSON conversion automatically
      const response = await axios.post('http://localhost:5000/api/employees', employee);

      if (response.status === 201 || response.status === 200) {
        alert("Success: " + response.data.message);
        setEmployee(initialState); // Clear form after success
      }
    } catch (error) {
      console.error("Axios Submission Error:", error);
      
      // Access the error message sent back by your Node.js server
      const serverMessage = error.response?.data?.message || "Internal Server Error";
      alert("Failed to add employee: " + serverMessage);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-slate-50 min-h-screen">
      <div className="bg-white shadow-xl rounded-2xl p-8 border border-slate-200">
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900">New Employee Registration</h1>
        <a 
      href="https://honore-github-io.vercel.app" className='bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded-full mt-4 inline-block transition-colors duration-300'
    >
      Designed by: ARASUBIZWA Honore
    </a>
        </header>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Employee ID </label>
              <input
                type="text"
                name="number"
                value={employee.number}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="EAV-2025-001"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">First Name</label>
              <input type="text" name="first_name" value={employee.first_name} onChange={handleChange} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Last Name</label>
              <input type="text" name="last_name" value={employee.last_name} onChange={handleChange} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Department</label>
              <select name="department" value={employee.department} onChange={handleChange} required className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                <option value="">Select Department...</option>
                <option value="Software Engineer">Software Engineer</option>
                <option value="Window Server Administrator">Window Server Administrator</option>
                <option value="IT Support">IT Support</option>
                <option value="Security">Cyber Security</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Position</label>
              <input type="text" name="position" value={employee.position} onChange={handleChange} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Gender</label>
              <select name="gender" value={employee.gender} onChange={handleChange} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                <option value="">Select...</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Telephone</label>
              <input type="tel" name="telephone" value={employee.telephone} onChange={handleChange} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="078..." />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Date Hired</label>
              <input type="date" name="hired_date" value={employee.hired_date} onChange={handleChange} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>

          <div className="pt-4">
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transform active:scale-[0.98] transition-all">
              Add New Employee
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEmployee;