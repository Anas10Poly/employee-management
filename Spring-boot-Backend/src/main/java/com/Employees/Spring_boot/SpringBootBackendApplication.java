package com.Employees.Spring_boot;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import com.Employees.Spring_boot.models.Employee;
import com.Employees.Spring_boot.repository.EmployeeRepository;

@SpringBootApplication
public class SpringBootBackendApplication  {

	public static void main(String[] args) {
		SpringApplication.run(SpringBootBackendApplication.class, args);
	}




}
