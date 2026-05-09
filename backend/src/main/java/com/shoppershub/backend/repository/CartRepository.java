package com.shoppershub.backend.repository;

import com.shoppershub.backend.model.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CartRepository extends JpaRepository<CartItem, Long> {
    List<CartItem> findByUserEmail(String userEmail);
    void deleteByUserEmail(String userEmail);
    void deleteById(Long id);

    Optional<CartItem> findByUserEmailAndProductId(
            String userEmail,
            Long productId
    );
}