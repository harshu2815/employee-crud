package com.example.crud.service;

import com.example.crud.entity.Employee;
import com.example.crud.repository.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

    @Service
    public class EmployeeService {

        private final EmployeeRepository repository;

        public EmployeeService(EmployeeRepository repository) {
            this.repository = repository;
        }

        public Employee save(Employee emp) {
            return repository.save(emp);
        }

        public List<Employee> getAll() {
            return repository.findAll();
        }

        public Employee getById(Long id) {
            return repository.findById(id).orElse(null);
        }

        public Employee update(Long id, Employee emp) {
            Employee existing = getById(id);
            if (existing != null) {
                existing.setName(emp.getName());
                existing.setSalary(emp.getSalary());
                return repository.save(existing);
            }
            return null;
        }

        public void delete(Long id) {
            repository.deleteById(id);
        }
    }

