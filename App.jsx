import React from 'react';
import './style.css';
import {useState} from 'react';

function App() {
  const SearchEmployee=()=>{
    const filteremployee=employees.filter((employee)=>{
      return employee.name.toLowerCase().includes(search.toLowerCase());
    })
    setfilteremployees(filteremployee);
  };
  const DeleteEmployee=(id)=>{
    const updateEmployees=employees.filter((employee)=>{
      return employee.id!==id; 
    })
    setemployees(updateEmployees);
    setfilteremployees(null);
  };
  const UpdateEmployee=()=>{
    const updateEmployee=employees.map((employee)=>{
          if(employee.id===editId){
            return {...employee,dept:editdept}
          }
        return employee;
      });
      setemployees(updateEmployee);
      setfilteremployees(null);
      seteditId(null);
      seteditdept("");
    };
  const AddEmployee=()=>{
    const newEmployee ={
     id:employees.length+1,
     name:name,
     age:Number(age),
     color:color,
     dept:dept
    }
    setemployees([...employees,newEmployee]);
    setfilteremployees(null);
    setname("");
    setage("");
    setcolor("");
    setdept("");
    setshowForm(false);
  };
  const[search,setsearch]=useState("");
  const[editId,seteditId]=useState(null);
  const[editdept,seteditdept]=useState("");
  const[showForm,setshowForm]=useState(false);
  const[name,setname]=useState("");
  const[age,setage]=useState("");
  const[color,setcolor]=useState("");
  const [dept,setdept]=useState("");
  const [employees, setemployees] = useState([
  {
    id: 1,
    name: "Arjun Mehta",
    age: 26,
    color: "Blue",
    dept: "Software Development"
  },
  {
    id: 2,
    name: "Sophia Williams",
    age: 28,
    color: "Purple",
    dept: "Human Resources"
  },
  {
    id: 3,
    name: "Daniel Carter",
    age: 31,
    color: "Black",
    dept: "Finance"
  },
  {
    id: 4,
    name: "Olivia Martin",
    age: 24,
    color: "Green",
    dept: "Marketing"
  },
  {
    id: 5,
    name: "Ethan Wilson",
    age: 29,
    color: "Grey",
    dept: "IT Support"
  },
  {
    id: 6,
    name: "Isabella Brown",
    age: 27,
    color: "Pink",
    dept: "UI/UX Design"
  },
  {
    id: 7,
    name: "Noah Anderson",
    age: 30,
    color: "Navy Blue",
    dept: "Quality Assurance"
  },
  {
    id: 8,
    name: "Emma Taylor",
    age: 25,
    color: "White",
    dept: "Software Development"
  },
  {
    id: 9,
    name: "Arun ",
    age: 30,
    color: "Orange",
    dept: "Data Analyst"
  }
]);
 const [filteremployees,setfilteremployees]=useState(null);
 const displayEmployees=filteremployees??employees;
   return (
    <div>
    <nav className="navbar navbar-dark bg-dark p-3">
     <h2>Employee Portal</h2>
     <ul>
        <li>Employee</li>
        <li>Dashboard</li>
        <li>About us</li>
        <li>Contact</li>
        <li>Settings</li>
     </ul>
     <button className="login-btn">Admin Login</button>
    </nav>
    <div className="container mt-5">
    <h1>Employee Management System</h1>
    <p>Welcome Admin</p>
    <div className="container mb-3 ">
    <div className="employee-actions">
     <input type="text"
      placeholder="Search Employee"
      value={search}
      onChange={
      (e)=>setsearch(e.target.value)
    }
    />
    <button className="btn btn-info" onClick={SearchEmployee}>Search</button>
    <button className="btn btn-danger" onClick={()=>{
      setsearch("")
      setfilteremployees(null)
      }}>Clear</button>
    </div>
    </div>
    <button className="btn btn-success" onClick={
      ()=>setshowForm(true)
    }>Add Employee</button>
    </div>
    {
     showForm && (<div className="container mt-3">
        <h4>Add Employee</h4>
        <input placeholder="employee name" value={name}
        onChange={
        (e)=>setname(e.target.value)
        }
        />
        <input placeholder="employee age" value={age}
        onChange={
          (e)=>setage(e.target.value)
        }
        />
        <input placeholder="employee color" value={color}
        onChange={
          (e)=>setcolor(e.target.value)
        }
        />
        <input placeholder="employee dept" value={dept}
        onChange={
          (e)=>setdept(e.target.value)
        }
        />
        <button className="btn btn-primary mt-3" 
        onClick={AddEmployee} >Add</button>
      </div>)
    }
    <div className="container mt-4">
      <div className="row">
    {
      displayEmployees.map((employee)=>(
        <div className="col-md-4"  key={employee.id}>
         <div className="card p-3 mb-3 shadow">
            <h4>{employee.name}</h4>
            <p>Age :{employee.age}</p>
            <p>Color :{employee.color}</p>
            <p>Department :{employee.dept}</p> 
            <div className="employee-actions">
            {
              editId===employee.id?(
               <div>
                 <input value={editdept} onChange={
                  (e)=>seteditdept(e.target.value)
                 }/>
                 <button onClick={UpdateEmployee} className="btn btn-success">Save</button>
               </div>
              ):(
               <div>
                 <button onClick={()=>{
                  seteditId(employee.id),
                  seteditdept(employee.dept)
                 }
                 } className="btn btn-warning">Edit</button>
               </div>
              )
            }
            <button className="btn btn-danger" 
            onClick={()=>DeleteEmployee(employee.id)}>Delete</button>
            </div>
         </div>
         </div>
    ))
    } </div>
    </div>
    </div>
   );
}

export default App
