package com.shoppershub.backend.controller;

import com.shoppershub.backend.model.Product;
import com.shoppershub.backend.service.ProductService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ProductController {

    private final ProductService service;

    public ProductController(ProductService service) {
        this.service = service;
    }

    // 🌍 Public API
    @GetMapping("/products")
    public List<Product> getProducts() {
        return service.getAllProducts();
    }

    // 👑 Admin API
    @PostMapping("/admin/products")
    public Product addProduct(@RequestBody Product product) {
        return service.addProduct(product);
    }

    // 👑 Admin API
    @DeleteMapping("/admin/products/{id}")
    public String deleteProduct(@PathVariable Long id) {
        service.deleteProduct(id);
        return "Product deleted";
    }

    @PutMapping("/admin/products/{id}")
    public Product updateProduct(
            @PathVariable Long id,
            @RequestBody Product product
    ) {

        return service.updateProduct(id, product);
    }
}