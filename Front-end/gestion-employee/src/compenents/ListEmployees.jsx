import { useEffect, useState } from "react";
import EmployeeService from '../service/EmployeeService';
import { useNavigate } from "react-router-dom";

function ListEmployees(){
    
    const [employees,setEmployees]=useState([]);
    const navigate=useNavigate();


    useEffect(()=>{
        
            EmployeeService.fetchEmployees()
                .then((reponse)=>{
                    setEmployees(reponse.data);
                })
                .catch((error)=>{
                console.error("Erreur lors du chargement :",error);

            });
    },[]);
    
   const handleDelete=(id)=>{
        EmployeeService.deleteEmployee(id)
            .then((reponse)=>{
                setEmployees(employees.filter((emp)=>emp.id!==id))
            })
            .catch((error)=>{
                console.error("Erreur lors du suppression :",error)});
    }

    return(
        <div className="container">
            <h3 className="text-center">List Employees</h3>
            <button className="bg-primary text-white rounded p-1 border-0 my-3" onClick={()=>navigate("/add-employee")}>Add Employee</button>
            <table className="table table-bordered table-striped">
                <thead>
                    <tr>
                        <td>Employee Id</td>
                        <td>Employee First Name</td>
                        <td> Employee Last Name</td>
                        <td>Employee Email</td>
                        <td>Actions</td>
                    </tr>
                </thead>
                <tbody>
                    {employees.map(
                        employee=>
                            <tr key={employee.id}>
                                <td>{employee.id}</td>
                                <td>{employee.firstName}</td>
                                <td>{employee.lastName}</td>
                                <td>{employee.mail}</td>
                                <td>
                                    <button className="btn btn-warning me-2" onClick={()=>navigate(`/edit-employee/${employee.id}`)}>Update</button>
                                    <button className="btn btn-danger ml-5" onClick={()=>handleDelete(employee.id)}>Delete</button>
                                </td>
                            </tr>
                    )

                    }
                </tbody>
            </table>
        </div>
    )
}
export default ListEmployees;