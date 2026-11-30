package com.example.demo.serviceImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.constants.MessageConstants;
import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.UserService;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public String registerUser(User user) {

        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return MessageConstants.EMAIL_EXISTS;
        }

        userRepository.save(user);
        return MessageConstants.USER_REGISTERED;
    }

    @Override
    public String loginUser(String email, String password) {

        return userRepository.findByEmail(email)
                .filter(user -> user.getPassword().equals(password))
                .map(user -> MessageConstants.LOGIN_SUCCESS)
                .orElse(MessageConstants.INVALID_CREDENTIALS);
    }

    @Override
public List<User> getAllUsers() {
    return userRepository.findAll();
}

    @Override
    public void deleteUserById(Long id) {
        
        if (userRepository.existsById(id)) {
            userRepository.deleteById(id); // Spring Data JPA is inbuild 
        } else {
            throw new RuntimeException("User not found with id: " + id);
        }
    }

}