package com.shoppershub.backend.controller;

import com.shoppershub.backend.model.CartItem;
import com.shoppershub.backend.service.CartService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService service;

    public CartController(CartService service) {
        this.service = service;
    }

    @PostMapping("/add/{productId}")
    public CartItem addToCart(
            @PathVariable Long productId,
            Authentication auth
    ) {

        String email = auth.getName();

        return service.addToCart(email, productId, 1);
    }

    @PutMapping("/{id}")
    public CartItem updateQuantity(
            @PathVariable Long id,
            @RequestParam int quantity
    ) {

        return service.updateQuantity(id, quantity);
    }

    @GetMapping
    public List<CartItem> getCart(Authentication auth) {
        String email = auth.getName();
        return service.getUserCart(email);
    }

    @DeleteMapping("/{id}")
    public String removeCartItem(@PathVariable Long id) {

        service.removeCartItem(id);

        return "Item removed from cart";
    }
}