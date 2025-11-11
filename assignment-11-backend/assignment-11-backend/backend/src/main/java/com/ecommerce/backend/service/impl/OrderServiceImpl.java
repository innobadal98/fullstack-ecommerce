package com.ecommerce.backend.service.impl;

import com.ecommerce.backend.dao.OrderDao;
import com.ecommerce.backend.dto.order.*;
import com.ecommerce.backend.dto.orderitem.OrderItemDTO;
import com.ecommerce.backend.entity.*;
import com.ecommerce.backend.enums.OrderStatus;
import com.ecommerce.backend.enums.DiscountType;
import com.ecommerce.backend.mapper.OrderMapper;
import com.ecommerce.backend.repository.AddressRepository;
import com.ecommerce.backend.repository.ProductRepository;
import com.ecommerce.backend.service.OrderItemService;
import com.ecommerce.backend.service.OrderService;
import com.ecommerce.backend.service.PromoCodeService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderServiceImpl implements OrderService {

    private final OrderDao orderDao;
    private final ProductRepository productRepository;
    private final OrderItemService orderItemService;
    private final PromoCodeService promoCodeService;
    private final AddressRepository addressRepository;

    // create - place new order
    @Override
    @Transactional
    public OrderResponseDTO placeOrder(OrderRequestDTO requestDTO) {

        // fetch cart items from request
        List<OrderItemDTO> items = requestDTO.getItems();

        if (items == null || items.isEmpty()) {
            throw new RuntimeException("No items found in order request");
        }

        BigDecimal total = BigDecimal.ZERO;
        BigDecimal discount = BigDecimal.ZERO;

        // Validate all products & stock before placing order
        for (OrderItemDTO item : items) {

            // handle invalid or missing productId gracefully
            Long productId = item.getProductId();
            if (productId == null) {
                log.warn("Missing productId for itemId={}, skipping item.", item.getItemId());
                continue;
            }

            Product product = productRepository.findById(productId)
                    .orElseThrow(() -> new RuntimeException("Product not found with id: " + productId));

            if (product.getStock() < item.getQuantity()) {
                throw new RuntimeException("Insufficient stock for product: " + product.getTitle());
            }

            // calculate total
            BigDecimal itemTotal = product.getPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
            total = total.add(itemTotal);
        }

        // Apply promo (if valid)
        if (requestDTO.getPromoCode() != null && !requestDTO.getPromoCode().isEmpty()) {
            try {
                var promoResponse = promoCodeService.validatePromo(requestDTO.getPromoCode());

                if (promoResponse.getDiscountType() == DiscountType.PERCENTAGE) {
                    discount = total.multiply(BigDecimal.valueOf(promoResponse.getDiscountValue() / 100));
                } else if (promoResponse.getDiscountType() == DiscountType.FIXED) {
                    discount = BigDecimal.valueOf(promoResponse.getDiscountValue());
                }

            } catch (Exception e) {
                log.warn("Invalid promo code: {}", e.getMessage());
                discount = BigDecimal.ZERO;
            }
        }

        // Fetch address
        Address address = addressRepository.findById(requestDTO.getAddressId())
                .orElseThrow(() -> new RuntimeException("Address not found with id: " + requestDTO.getAddressId()));

        // Build order entity
        Order order = Order.builder()
                .userId(requestDTO.getUserId())
                .address(address)
                .status(OrderStatus.PLACED)
                .totalAmount(total)
                .discountApplied(discount)
                .orderDate(LocalDateTime.now())
                .promoCode(requestDTO.getPromoCode())
                .build();

        // save order
        Order savedOrder = orderDao.save(order);

        // Save order items & deduct stock
        for (OrderItemDTO dto : items) {
            Long productId = dto.getProductId();

            if (productId == null) {
                log.warn("Skipping item with null productId (itemId={})", dto.getItemId());
                continue;
            }

            Product product = productRepository.findById(productId)
                    .orElseThrow(() -> new RuntimeException("Product not found with id: " + productId));

            // deduct stock
            product.setStock(product.getStock() - dto.getQuantity());
            productRepository.save(product);

            // save order item
            orderItemService.saveOrderItem(dto, product, savedOrder);
        }

        log.info("Order placed successfully for userId={}, total={}", requestDTO.getUserId(), total);

        return OrderMapper.toDTO(savedOrder);
    }

    // checking - get all orders by user
    @Override
    @Transactional(readOnly = true)
    public List<OrderResponseDTO> getOrdersByUser(Long userId) {
        List<Order> orders = orderDao.findByUserId(userId);
        return orders.stream()
                .map(OrderMapper::toDTO)
                .collect(Collectors.toList());
    }

    // update - cancel order
    @Override
    @Transactional
    public String cancelOrder(Long orderId) {
        Order order = orderDao.findById(orderId);
        if (order == null) {
            throw new RuntimeException("Order not found with id: " + orderId);
        }

        if (order.getStatus() != OrderStatus.PLACED) {
            throw new RuntimeException("Order cannot be cancelled now");
        }

        order.setStatus(OrderStatus.CANCELLED);
        orderDao.save(order);

        for (OrderItem item : order.getOrderItems()) {
            Product product = item.getProduct();
            product.setStock(product.getStock() + item.getQuantity());
            productRepository.save(product);
        }

        log.info("Order cancelled with id={}", orderId);
        return "Order cancelled successfully";
    }

    // scheduler - auto deliver after 6 hours
    @Scheduled(fixedRate = 300000) // every 5 min
    @Transactional
    public void autoDeliverOrders() {
        List<Order> placedOrders = orderDao.findByStatus(OrderStatus.PLACED);

        for (Order order : placedOrders) {
            if (order.getOrderDate().isBefore(LocalDateTime.now().minusHours(6))) {
                order.setStatus(OrderStatus.DELIVERED);
                order.setDeliveryDate(LocalDateTime.now());
                orderDao.save(order);
            }
        }
    }

    // get order summary list
    @Override
    @Transactional(readOnly = true)
    public List<OrderSummaryDTO> getOrderSummaryByUser(Long userId) {
        return orderDao.findByUserId(userId)
                .stream()
                .map(OrderMapper::toSummaryDTO)
                .collect(Collectors.toList());
    }

    // get detailed order by id
    @Override
    @Transactional(readOnly = true)
    public OrderDetailsDTO getOrderDetails(Long orderId) {
        Order order = orderDao.findById(orderId);
        if (order == null) {
            throw new RuntimeException("Order not found with id: " + orderId);
        }
        return OrderMapper.toDetailsDTO(order);
    }
}
