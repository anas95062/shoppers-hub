package com.shoppershub.backend.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    public EmailService(
            JavaMailSender mailSender
    ) {
        this.mailSender = mailSender;
    }

    public void sendOrderEmail(
            String toEmail
    ) {

        SimpleMailMessage message =
                new SimpleMailMessage();

        message.setTo(toEmail);

        message.setSubject(
                "Order Confirmed ✅"
        );

        message.setText(
                "Thank you for shopping with Shoppers Hub!\n\n"
                        +
                        "Your order has been placed successfully 🎉"
        );

        mailSender.send(message);
    }
}