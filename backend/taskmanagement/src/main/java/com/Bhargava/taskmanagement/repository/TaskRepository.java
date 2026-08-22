package com.Bhargava.taskmanagement.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Bhargava.taskmanagement.entity.Task;

public interface TaskRepository extends JpaRepository<Task, Long> {

}