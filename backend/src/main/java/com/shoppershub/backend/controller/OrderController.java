package com.shoppershub.backend.controller;

import com.shoppershub.backend.model.Order;
import com.shoppershub.backend.service.OrderService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService service;

    public OrderController(OrderService service) {
        this.service = service;
    }

    @PostMapping("/place")
    public Order placeOrder(Authentication auth) {
        String email = auth.getName();
        return service.placeOrder(email);
    }

    @GetMapping
    public List<Order> getOrders(Authentication auth) {
        String email = auth.getName();
        return service.getUserOrders(email);
    }
}