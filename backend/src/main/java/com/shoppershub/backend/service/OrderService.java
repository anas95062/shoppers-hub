package com.shoppershub.backend.service;

import com.shoppershub.backend.model.CartItem;
import com.shoppershub.backend.model.Order;
import com.shoppershub.backend.repository.CartRepository;
import com.shoppershub.backend.repository.OrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.shoppershub.backend.service.EmailService;

import java.util.List;

@Service
public class OrderService {

    private final CartRepository cartRepo;
    private final OrderRepository orderRepo;
    private final EmailService emailService;

    public OrderService(
            CartRepository cartRepo,
            OrderRepository orderRepo,
            EmailService emailService
    ) {
        this.cartRepo = cartRepo;
        this.orderRepo = orderRepo;
        this.emailService = emailService;
    }

    @Transactional
    public Order placeOrder(String email) {

        List<CartItem> cartItems = cartRepo.findByUserEmail(email);

        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        double total = cartItems.stream()
                .mapToDouble(item -> item.getProduct().getPrice() * item.getQuantity())
                .sum();

        Order order = new Order();
        order.setUserEmail(email);
        order.setTotalAmount(total);

        StringBuilder productDetails = new StringBuilder();

        for (CartItem item : cartItems) {
            productDetails.append(item.getProduct().getName())
                    .append(" x ")
                    .append(item.getQuantity())
                    .append(", ");
        }

        order.setProducts(productDetails.toString());

        Order savedOrder = orderRepo.save(order);

        emailService.sendOrderEmail(email);

        cartRepo.deleteByUserEmail(email);

        return savedOrder;
    }

    public List<Order> getUserOrders(String email) {
        return orderRepo.findByUserEmail(email);
    }
}