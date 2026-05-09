package com.shoppershub.backend.repository;

import com.shoppershub.backend.model.WishlistItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface WishlistRepository
        extends JpaRepository<WishlistItem, Long> {

    List<WishlistItem> findByUserEmail(String userEmail);

    boolean existsByUserEmailAndProductId(
            String userEmail,
            Long productId
    );
}