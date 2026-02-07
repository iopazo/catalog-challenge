package com.wm.catalog.repository;

import com.wm.catalog.model.Product;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.*;
import java.util.stream.Collectors;

@Repository
public class ProductRepository {

    private final List<Product> products = new ArrayList<>();

    public List<Product> findAll() {
        return new ArrayList<>(products);
    }

    public Optional<Product> findById(String id) {
        return products.stream()
                .filter(p -> p.getId().equals(id))
                .findFirst();
    }

    public List<Product> searchProducts(String query, String category, String brand,
                                       BigDecimal minPrice, BigDecimal maxPrice,
                                       Boolean inStock) {
        return products.stream()
                .filter(p -> query == null || query.isEmpty() ||
                        p.getName().toLowerCase().contains(query.toLowerCase()) ||
                        p.getDescription().toLowerCase().contains(query.toLowerCase()))
                .filter(p -> category == null || p.getCategory().equals(category))
                .filter(p -> brand == null || p.getBrand().equals(brand))
                .filter(p -> minPrice == null || p.getPrice().compareTo(minPrice) >= 0)
                .filter(p -> maxPrice == null || p.getPrice().compareTo(maxPrice) <= 0)
                .filter(p -> inStock == null || (inStock ? p.getStock() > 0 : p.getStock() == 0))
                .collect(Collectors.toList());
    }

    public List<String> findAllCategories() {
        return products.stream()
                .map(Product::getCategory)
                .distinct()
                .sorted()
                .collect(Collectors.toList());
    }

    public List<String> findAllBrands() {
        return products.stream()
                .map(Product::getBrand)
                .distinct()
                .sorted()
                .collect(Collectors.toList());
    }

    public void saveAll(List<Product> newProducts) {
        products.clear();
        products.addAll(newProducts);
    }

    public int count() {
        return products.size();
    }
}