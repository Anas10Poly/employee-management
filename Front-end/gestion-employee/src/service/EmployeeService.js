import axios from "axios";
 
const  EMPLOYEE_BASE_REST_API_URL="http://localhost:8080/api/v1/employees";
const fetchEmployees=()=>{
    return axios.get(EMPLOYEE_BASE_REST_API_URL)
        
}
const createEmployees=(employee)=>{
    return axios.post(EMPLOYEE_BASE_REST_API_URL,employee)
        
}
const getElementByID=(id)=>{
    return axios.get(`${EMPLOYEE_BASE_REST_API_URL}/${id}`)
}

const updateEmployee=(id,employee)=>{
    return axios.put(`${EMPLOYEE_BASE_REST_API_URL}/${id}`,employee)
}

const deleteEmployee=(id)=>{
    return axios.delete(`${EMPLOYEE_BASE_REST_API_URL}/${id}`)
}


const EmployeeService={
    fetchEmployees,
    createEmployees,
    getElementByID,
    updateEmployee,
    deleteEmployee
}
export default EmployeeService