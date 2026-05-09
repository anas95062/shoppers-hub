package com.shoppershub.backend.service;

import com.shoppershub.backend.model.CartItem;
import com.shoppershub.backend.model.Product;
import com.shoppershub.backend.repository.CartRepository;
import com.shoppershub.backend.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CartService {

    private final CartRepository cartRepo;
    private final ProductRepository productRepo;

    public CartService(CartRepository cartRepo, ProductRepository productRepo) {
        this.cartRepo = cartRepo;
        this.productRepo = productRepo;
    }

    public CartItem addToCart(
            String email,
            Long productId,
            int quantity
    ) {

        Product product = productRepo.findById(productId)
                .orElseThrow(() ->
                        new RuntimeException("Product not found"));

        Optional<CartItem> existingCartItem =
                cartRepo.findByUserEmailAndProductId(
                        email,
                        productId
                );

        // 🔥 if product already exists in cart
        if (existingCartItem.isPresent()) {

            CartItem cartItem = existingCartItem.get();

            cartItem.setQuantity(
                    cartItem.getQuantity() + quantity
            );

            return cartRepo.save(cartItem);
        }

        // 🔥 create new cart item
        CartItem cartItem = new CartItem();

        cartItem.setUserEmail(email);

        cartItem.setProduct(product);

        cartItem.setQuantity(quantity);

        return cartRepo.save(cartItem);
    }

    public CartItem updateQuantity(Long id, int quantity) {

        CartItem cartItem = cartRepo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Cart item not found"));

        // 🔥 remove item if quantity becomes 0
        if (quantity <= 0) {

            cartRepo.delete(cartItem);

            return null;
        }

        cartItem.setQuantity(quantity);

        return cartRepo.save(cartItem);
    }

    public List<CartItem> getUserCart(String email) {
        return cartRepo.findByUserEmail(email);
    }

    public void removeCartItem(Long id) {
        cartRepo.deleteById(id);
    }
}