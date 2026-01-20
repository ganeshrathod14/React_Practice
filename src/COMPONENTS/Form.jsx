import React, { useState } from "react";

const Form = () => {
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert(`Hello ${formData.name}, your form is submitted!`);
  };

  return (
    <div className="form-container">
      <h2>Employee Form </h2>
      <form onSubmit={handleSubmit}>
        
        <div>
          <label>Name: </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        
        <div>
          <label>Email: </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        
        <div>
          <label>Password: </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Form;
