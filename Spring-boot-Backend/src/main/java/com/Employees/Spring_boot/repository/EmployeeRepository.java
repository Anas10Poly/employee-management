package com.Employees.Spring_boot.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.Employees.Spring_boot.models.Employee;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

	//CRUD Operation
}
