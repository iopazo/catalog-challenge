package com.wm.catalog.service;

import com.wm.catalog.dto.ProductDTO;
import com.wm.catalog.dto.SearchCriteria;
import com.wm.catalog.model.Product;
import com.wm.catalog.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    @Autowired
    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public Page<ProductDTO> searchProducts(SearchCriteria criteria) {
        List<Product> products = productRepository.searchProducts(
                criteria.getQuery(),
                criteria.getCategory(),
                criteria.getBrand(),
                criteria.getMinPrice(),
                criteria.getMaxPrice(),
                criteria.getInStock()
        );

        List<Product> sortedProducts = sortProducts(products, criteria.getSortBy(), criteria.getSortDirection());

        int page = criteria.getPage() != null ? criteria.getPage() : 0;
        int size = criteria.getSize() != null ? criteria.getSize() : 20;

        int start = page * size;
        int end = Math.min(start + size, sortedProducts.size());

        List<ProductDTO> paginatedProducts = sortedProducts.subList(start, end).stream()
                .map(ProductDTO::fromEntity)
                .collect(Collectors.toList());

        PageRequest pageRequest = PageRequest.of(page, size);
        return new PageImpl<>(paginatedProducts, pageRequest, sortedProducts.size());
    }

    public Optional<ProductDTO> findById(String id) {
        return productRepository.findById(id)
                .map(ProductDTO::fromEntity);
    }

    public List<String> getAllCategories() {
        return productRepository.findAllCategories();
    }

    public List<String> getAllBrands() {
        return productRepository.findAllBrands();
    }

    private List<Product> sortProducts(List<Product> products, String sortBy, String sortDirection) {
        Comparator<Product> comparator = null;

        if (sortBy != null) {
            switch (sortBy.toLowerCase()) {
                case "price":
                    comparator = Comparator.comparing(Product::getPrice);
                    break;
                case "name":
                    comparator = Comparator.comparing(Product::getName);
                    break;
                case "stock":
                    comparator = Comparator.comparing(Product::getStock);
                    break;
                case "category":
                    comparator = Comparator.comparing(Product::getCategory);
                    break;
                case "brand":
                    comparator = Comparator.comparing(Product::getBrand);
                    break;
                default:
                    comparator = Comparator.comparing(Product::getName);
            }

            if (sortDirection != null && sortDirection.equalsIgnoreCase("desc")) {
                comparator = comparator.reversed();
            }

            return products.stream()
                    .sorted(comparator)
                    .collect(Collectors.toList());
        }

        return products;
    }
}