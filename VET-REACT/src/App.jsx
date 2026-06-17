return(
    <div 
    style={{
      width:"700px",
      margin: "30px auto",
      padding:"25px",
      borderRadius:"15px",
      boxShadow:"0 0 15px rgba(0,0,0,0.2)"
    }}>
      <h1
      style={{
        textAlign:"center"
      }}>Learner Registration</h1>
      <input

          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) =>
          setName(e.target.value)
        }

          style={inputStyle}
      />

      <input
      type="email" 
      placeholder="Enter Email" 
      value={email}
      onChange={(e) =>
        setEmail(e.target.value)
      }
    style={inputStyle}
      />
      <input 
      type="text" 
      placeholder="Enter Department" 
      value={department}
      onChange={(e)=>
        setDepartment(e.target.value)
      
      }

      style={inputStyle}

      />
        <input
        type="number"
        placeholder="Enter Age"
        value={age}
        onChange={(e) =>
          setAge(e.target.value)

        }
      style={inputStyle}
      />

      <button

      onClick={handleSubmit}
      style={buttonStyle}
      >
        {

          editIndex !==null
          ?
          "Update Student"
          :
          "Add Student"
        }
      </button>
      <h2>
        Student List
      </h2>
      <table
      border="1"
      cellPadding="10"
      style={{
        width:"100%",
        borderCollapse:
        "collapse"
      }}
      >
        <thead>
          <tr>
            <th>NAME</th>
            <th>EMAIL</th>
            <th>DEPARTMENT</th>
            <th>AGE</th>
            <th>ACTION</th>
          </tr>
        </thead>
        <tbody>
          {
            students.map(
            (student, index) => (
              <tr key={index}>
                <td>
                  {student.name}
                </td>
                <td>
                  {student.email}
                </td>
                <td>
                  {student.department}
                </td>
                <td>
                  {student.age}
                </td>
                <td>
                  <button
                    onClick={() => handleEdit(index)}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    style={{
                      marginLeft: "10px"
                    }}
                  >
                    Dlete

                  </button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  )
import { useState, useEffect } from "react";

function App() {
    
   const [name, setName] = useState("");
   const [email, setEmail] = useState("");
   const [department,setDepartment] = useState("");
   const [age,setAge] = useState("");

   const [students, setStudents] = useState([]);
    
   const [editIndex, setEditIndex] = useState(null);

useEffect (() => {

  const savesStudents =
     JSON.parse(
      localStorage.getItem("students")
    ) || [];

    setStudents(savedStudents);

    
 }, []);
}
  const handleSubmit = () => {

     if (
       name === "" ||
       email === "" ||
       department === "" ||
       age === ""

    ) {

      alert("Please fill all fields");

      return;
    }
  
  const student = {
     
    name,

    email,

    department,

    age

  };
  if (editIndex !== null) {
      const updatedStudents = [...students];

      updatedStudents[editIndex] = student;

      setstudents(updatedStudents);

      localstorage.setItem(

        "students",

        JSON.stringify(updatedStudents)
      );

      setEditIndex(null);

  }
  else {

     const updatedStudents = [

       ...students,

       student
     ];

     setStudents(updatedStudents);

     localStudents. setItem(

        "students",

        Json.stringify(updatedStudents)
     );
    } 

    setName("");
    setEmail("");
    setDepartment("");
    setAge("")
  };
    const handleEdit = (index) => {

      const student = students [index];

      setName(student.name);

      setEmail(student.email);

      setDepartment(student.department);

      setAge(student.age);

      setyEditIndex(index);
     };


     
