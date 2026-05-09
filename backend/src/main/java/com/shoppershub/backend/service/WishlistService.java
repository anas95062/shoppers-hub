package com.shoppershub.backend.service;

import com.shoppershub.backend.model.Product;
import com.shoppershub.backend.model.WishlistItem;
import com.shoppershub.backend.repository.ProductRepository;
import com.shoppershub.backend.repository.WishlistRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WishlistService {

    private final WishlistRepository wishlistRepository;
    private final ProductRepository productRepository;

    public WishlistService(
            WishlistRepository wishlistRepository,
            ProductRepository productRepository
    ) {
        this.wishlistRepository = wishlistRepository;
        this.productRepository = productRepository;
    }

    public WishlistItem addWishlist(
            String email,
            Long productId
    ) {

        boolean exists =
                wishlistRepository
                        .existsByUserEmailAndProductId(
                                email,
                                productId
                        );

        if (exists) {
            throw new RuntimeException(
                    "Already in wishlist"
            );
        }

        Product product =
                productRepository.findById(productId)
                        .orElseThrow();

        WishlistItem item = new WishlistItem();

        item.setUserEmail(email);
        item.setProduct(product);

        return wishlistRepository.save(item);
    }

    public List<WishlistItem> getWishlist(
            String email
    ) {
        return wishlistRepository.findByUserEmail(email);
    }

    public void removeWishlist(Long id) {
        wishlistRepository.deleteById(id);
    }
}