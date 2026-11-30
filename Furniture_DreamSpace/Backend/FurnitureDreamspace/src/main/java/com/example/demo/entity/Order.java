package com.example.demo.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "product-orders-data")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String firstName;
    private String lastName;
    private String email;
    private String mobileNumber;
    private String pincode;
    private String city;
    private String productNames;
    private Integer totalQuantity;

    @Column(length = 500)
    private String address;

    private String paymentMethod;
    private Double totalAmount;

    public Order() {
    }

    // Getters & Setters

    public Long getId() 
    { 
        return id; 
    }

    public String getFirstName() 
    { 
        return firstName; 
    }

    public String getLastName() 
    { 
        return lastName; 
    }

    public String getEmail() 
    { 
        return email; 
    }

    public String getMobileNumber() 
    { 
        return mobileNumber; 
    }

    public String getPincode() 
    { 
        return pincode; 
    }

    public String getCity() 
    { 
        return city; 
    }

    public String getAddress() 
    { 
        return address; 
    }

    public String getPaymentMethod() 
    { 
        return paymentMethod; 
    }

    public Double getTotalAmount() 
    { 
        return totalAmount; 
    }

    public String getProductNames() 
    { 
        return productNames;
    }

    public Integer getTotalQuantity() 
    { 
        return totalQuantity; 
    }

    public void setId(Long id) 
    { 
        this.id = id; 
    }

    public void setFirstName(String firstName) 
    { 
        this.firstName = firstName; 
    }

    public void setLastName(String lastName) 
    { 
        this.lastName = lastName; 
    }

    public void setEmail(String email) 
    { 
        this.email = email; 
    }

    public void setMobileNumber(String mobileNumber) 
    { 
        this.mobileNumber = mobileNumber; 
    }

    public void setPincode(String pincode) 
    { 
        this.pincode = pincode; 
    }

    public void setCity(String city) 
    { 
        this.city = city; 
    }

    public void setAddress(String address) 
    { 
        this.address = address; 
    }

    public void setPaymentMethod(String paymentMethod) 
    { 
        this.paymentMethod = paymentMethod; 
    }

    public void setTotalAmount(Double totalAmount) 
    { 
        this.totalAmount = totalAmount; 
    }

    public void setProductNames(String productNames) 
    { 
        this.productNames = productNames; 
    }

    public void setTotalQuantity(Integer totalQuantity) 
    { 
        this.totalQuantity = totalQuantity; 
    }
}