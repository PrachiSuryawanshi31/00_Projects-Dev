package com.example.demo.serviceImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.constants.MessageConstants;
import com.example.demo.entity.Order;
import com.example.demo.repository.OrderRepository;
import com.example.demo.service.OrderService;

@Service
public class OrderServiceImpl implements OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Override
    public String placeOrder(Order order) {

        orderRepository.save(order);
        return MessageConstants.ORDER_PLACED;
    }
    @Override
public List<Order> getAllOrders() {
    return orderRepository.findAll();
}
}