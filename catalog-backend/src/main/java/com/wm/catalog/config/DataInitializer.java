package com.wm.catalog.config;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.wm.catalog.model.Product;
import com.wm.catalog.repository.ProductRepository;
import jakarta.annotation.PostConstruct;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Component;

import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

@Component
public class DataInitializer {

    private static final Logger logger = LoggerFactory.getLogger(DataInitializer.class);

    private final ProductRepository productRepository;
    private final ObjectMapper objectMapper;

    @Autowired
    public DataInitializer(ProductRepository productRepository) {
        this.productRepository = productRepository;
        this.objectMapper = new ObjectMapper();
    }

    @PostConstruct
    public void init() {
        try {
            List<Product> products = loadProductsFromFile();
            productRepository.saveAll(products);
            logger.info("Loaded {} products from catalog.json", products.size());
        } catch (IOException e) {
            logger.error("Failed to load products from file", e);
        }
    }

    private List<Product> loadProductsFromFile() throws IOException {
        Path catalogPath = Paths.get("catalog.json");

        if (Files.exists(catalogPath)) {
            logger.info("Loading products from external file: catalog.json");
            return objectMapper.readValue(
                Files.readAllBytes(catalogPath),
                new TypeReference<List<Product>>() {}
            );
        } else {
            logger.info("Loading products from classpath: catalog.json");
            Resource resource = new ClassPathResource("catalog.json");
            try (InputStream inputStream = resource.getInputStream()) {
                return objectMapper.readValue(inputStream, new TypeReference<List<Product>>() {});
            }
        }
    }
}