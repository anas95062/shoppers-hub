package com.shoppershub.backend.controller;

import com.shoppershub.backend.model.WishlistItem;
import com.shoppershub.backend.service.WishlistService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    private final WishlistService service;

    public WishlistController(
            WishlistService service
    ) {
        this.service = service;
    }

    @PostMapping("/add/{productId}")
    public WishlistItem addWishlist(
            @PathVariable Long productId,
            Authentication auth
    ) {

        String email = auth.getName();

        return service.addWishlist(
                email,
                productId
        );
    }

    @GetMapping
    public List<WishlistItem> getWishlist(
            Authentication auth
    ) {

        String email = auth.getName();

        return service.getWishlist(email);
    }

    @DeleteMapping("/{id}")
    public String removeWishlist(
            @PathVariable Long id
    ) {

        service.removeWishlist(id);

        return "Removed from wishlist";
    }
}