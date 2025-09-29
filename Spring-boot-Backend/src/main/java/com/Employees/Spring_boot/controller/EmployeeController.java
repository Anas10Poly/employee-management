package com.Employees.Spring_boot.controller;

import java.util.List;

import com.Employees.Spring_boot.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.Employees.Spring_boot.models.Employee;
import com.Employees.Spring_boot.repository.EmployeeRepository;

@CrossOrigin({"http://localhost:5173/"})
@RestController
@RequestMapping("/api/v1/employees")
public class EmployeeController {

	@Autowired
	private EmployeeRepository employeeRepository;
	
	@GetMapping
	public List<Employee> getAllEmployee(){
		return employeeRepository.findAll();
		
	}

	@PostMapping
	public Employee createEmployee(@RequestBody Employee employee){
		return employeeRepository.save(employee);
	}

	@GetMapping("{id}")
	public ResponseEntity<Employee> getEmployeeById(@PathVariable  long id){
		Employee employee=employeeRepository.findById(id)
				.orElseThrow(()->new ResourceNotFoundException("Employee not exist with id:"+id));
		return ResponseEntity.ok(employee);
	}
	@PutMapping("{id}")
	public ResponseEntity<Employee> updateEmployee(@PathVariable long id , @RequestBody Employee employeeDetails){
		Employee updateEmployee=employeeRepository.findById(id)
				.orElseThrow(()->new ResourceNotFoundException("Employee not exist with id:"+id));

		updateEmployee.setFirstName(employeeDetails.getFirstName());
		updateEmployee.setLastName(employeeDetails.getLastName());
		updateEmployee.setMail(employeeDetails.getMail());

		employeeRepository.save(updateEmployee);

		return ResponseEntity.ok(updateEmployee);

	}

	@DeleteMapping("{id}")
	public ResponseEntity<HttpStatus> deleteEmployee(@PathVariable long id){
		Employee employee=employeeRepository.findById(id)
				.orElseThrow(()->new ResourceNotFoundException("Employee not exist with id:"+id));

		employeeRepository.delete(employee);

		return new ResponseEntity<>(HttpStatus.NO_CONTENT);
	}


}

