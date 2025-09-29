import React, { useEffect, useState } from 'react'
import EmployeeService from '../service/EmployeeService';
import { useNavigate, useParams } from 'react-router-dom';


export default function AddEmployee() {
        const [form,setForm]=useState(
            {
                    firstName:"",
                    lastName:"",
                    mail:""
            }
        );
        const navigate=useNavigate();
        const {id}=useParams();


       const handlechange=(e)=>{
            const{name,value}=e.target;

            setForm(
                {
                    ...form,
                    [name]:value
                }
            )
       } 
       const handleSubmit=(e)=>{
            e.preventDefault();

            EmployeeService.createEmployees(form)
            .then((reponse)=>{
                    console.log("Employée créer :",reponse.data);
                    navigate("/")
            })
            .catch((error)=>{
                console.error("erreur:",error)
            })
       }
       
       const handleUpdate=(e)=>{
        e.preventDefault();
        EmployeeService.updateEmployee(id,form)
            .then((reponse)=>{
                    console.log("Employée mise à jour :",reponse.data);
                    navigate("/")
            })
            .catch((error)=>{
                console.error("erreur:",error)
            })
       }

       useEffect(()=>{
        if(id){
            EmployeeService.getElementByID(id)
            .then((response)=>{
                setForm({
                    firstName:response.data.firstName ,
                    lastName:response.data.lastName,
                    mail:response.data.mail 
                })
            })
            .catch((error)=>{
                console.error("Erreur :",error)
            })

       }
        },
        
    
    [id])
    
    const title=()=>{
        if(id){
            return "Update Employee"
        }
        else{
            return "Add Employee"
        }
    }
    const handlePage=()=>{
        if(id){
            return <button type="button" className='btn btn-info me-2' onClick={handleUpdate}>Update</button>
        }else{
            return <button type="button" className='btn btn-success me-2' onClick={handleSubmit}>Submit</button>
        }
    }

  return (
    <div className='container'>
        <div className='row'>
            <div className='card col-md-6 offset-md-3 offset-md-3'>
                <h2 className='text-center'>{title()}</h2>
                <div className='card-body'>
                    <form>
                        <div className='form-group mb-2'>
                            <label className='form-label'>First Name:</label>
                            <input type='text' placeholder='Fist name' name="firstName" className='form-control'  value={form.firstName} onChange={handlechange}/>

                        </div>
                        <div className='form-group mb-2'>
                            <label className='form-label'>Last Name:</label>
                            <input type='text' placeholder='Last name'name='lastName' className='form-control' value={form.lastName} onChange={handlechange}/>

                        </div>
                        <div className='form-group mb-2'>
                            <label className='form-label'>Mail:</label>
                            <input type='text' placeholder='Mail' name="mail" className='form-control' value={form.mail} onChange={handlechange}/>

                        </div>
                        <div>
                            {handlePage()}
                            <button type="button" className='btn btn-danger' onClick={()=>navigate("/")}>Cancel</button>
                        </div>

                    </form>

                </div>
            </div>
        </div>
    </div>
  )
}
