package com.wm.catalog.controller;

import com.wm.catalog.dto.SearchCriteria;
import com.wm.catalog.repository.ProductRepository;
import com.wm.catalog.service.ProductService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class ProductControllerTest {

    @Autowired
    private ProductService productService;

    @Autowired
    private ProductRepository productRepository;

    @Test
    void contextLoads() {
        assertNotNull(productService);
        assertNotNull(productRepository);
    }

    @Test
    void shouldLoadProducts() {
        assertTrue(productRepository.count() > 0);
    }

    @Test
    void shouldGetCategories() {
        var categories = productService.getAllCategories();
        assertNotNull(categories);
        assertFalse(categories.isEmpty());
    }

    @Test
    void shouldGetBrands() {
        var brands = productService.getAllBrands();
        assertNotNull(brands);
        assertFalse(brands.isEmpty());
    }

    @Test
    void shouldFindProductById() {
        var product = productService.findById("p-001");
        assertTrue(product.isPresent());
        assertEquals("p-001", product.get().getId());
    }

    @Test
    void shouldReturnEmptyForInvalidProduct() {
        var product = productService.findById("invalid-id");
        assertFalse(product.isPresent());
    }

    @Test
    void shouldFilterProductsInStock() {
        SearchCriteria criteria = new SearchCriteria();
        criteria.setInStock(true);
        var products = productService.searchProducts(criteria);

        assertNotNull(products);
        products.getContent().forEach(product ->
            assertTrue(product.isInStock(), "All products should be in stock")
        );
    }

    @Test
    void shouldFilterProductsOutOfStock() {
        SearchCriteria criteria = new SearchCriteria();
        criteria.setInStock(false);
        var products = productService.searchProducts(criteria);

        assertNotNull(products);
        assertEquals(0, products.getTotalElements(),
            "Should return 0 products when filtering by out of stock (all products have stock)");
    }

    @Test
    void shouldReturnAllProductsWhenInStockIsNull() {
        SearchCriteria criteria = new SearchCriteria();
        criteria.setInStock(null);
        var products = productService.searchProducts(criteria);

        assertNotNull(products);
        assertEquals(10, products.getTotalElements(), "Should return all 10 products");
    }
}