package com.example.demo.service;

import java.util.List;

import com.example.demo.entity.User;

public interface UserService {

    String registerUser(User user);

    String loginUser(String email, String password);

    List<User> getAllUsers();

    void deleteUserById(Long id);
}