package com.shoppershub.backend.controller;

import com.shoppershub.backend.payment.RazorpayService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payment")
public class PaymentController {

    private final RazorpayService service;

    public PaymentController(
            RazorpayService service
    ) {
        this.service = service;
    }

    @PostMapping("/create-order")
    public String createOrder(
            @RequestParam int amount
    ) throws Exception {

        return service.createOrder(amount);
    }
}