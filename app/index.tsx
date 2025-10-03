import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Animated,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  hasAR: boolean;
}

interface Category {
  name: string;
  image: string;
}

export default function HomeScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const bounceAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const router = useRouter();

  const [featuredProducts] = useState<Product[]>([
    {
      id: 1,
      name: "Classic Denim Jacket",
      price: 89.99,
      category: "Jackets",
      image:
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600",
      hasAR: true,
    },
    {
      id: 2,
      name: "Summer Floral Dress",
      price: 65.99,
      category: "Dresses",
      image:
        "https://i.pinimg.com/originals/36/7e/1b/367e1be2960671f136a11eecf037bf95.jpg",
      hasAR: true,
    },
    {
      id: 3,
      name: "Baggy Jeans",
      price: 49.99,
      category: "Bottoms",
      image:
        "https://i.pinimg.com/736x/ac/77/19/ac7719ee85aa01a755bcbee6f285d91a.jpg",
      hasAR: true,
    },
    {
      id: 4,
      name: "Premium T-Shirt",
      price: 29.99,
      category: "Tops",
      image:
        "https://lsco.scene7.com/is/image/lsco/358830271-detail1-pdp?fmt=jpeg&qlt=70&resMode=sharp2&fit=crop,1&op_usm=0.6,0.6,8&wid=2000&hei=2500",
      hasAR: true,
    },
  ]);

  const categories: Category[] = [
    {
      name: "Tops",
      image:
        "https://assets.ajio.com/medias/sys_master/root/20220817/M752/62fc21ecaeb26917617a4c86/-1117Wx1400H-463593317-black-MODEL.jpg",
    },
    {
      name: "Bottoms",
      image:
        "https://i.pinimg.com/736x/ac/77/19/ac7719ee85aa01a755bcbee6f285d91a.jpg",
    },
    {
      name: "Dresses",
      image:
        "https://assets.panashindia.com/media/catalog/product/cache/1/image/9df78eab33525d08d6e5fb8d27136e95/4/1/4135sl06-7801neelam3.jpg",
    },
    {
      name: "Jackets",
      image:
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600",
    },
    {
      name: "Shoes",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600",
    },
    {
      name: "Accessories",
      image:
        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600",
    },
  ];

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      }),
      Animated.spring(bounceAnim, {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header with Sign In & Profile */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.push("/signin")}>
            <Text style={styles.headerLink}>Sign In</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/profile")}>
            <Text style={styles.headerLink}>Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Logo */}
        <Animated.View
          style={[
            styles.logoContainer,
            { opacity: fadeAnim, transform: [{ scale: bounceAnim }] },
          ]}
        >
          <Image
            source={require("../assets/images/1.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </Animated.View>

        {/* Hero Section */}
        <Animated.View 
          style={[
            styles.hero,
            { 
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }] 
            }
          ]}
        >
          <Text style={styles.heroText}>Style • Fit • Confidence</Text>
          <Text style={styles.heroSubtext}>
            Try before you buy with augmented reality
          </Text>
          <TouchableOpacity 
            style={styles.arButton}
            onPress={() => router.push('/ar-tryon')}
          >
            <Text style={styles.arButtonText}>Start AR Experience</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Categories Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop Categories</Text>
          <View style={styles.categoriesGrid}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.name}
                style={styles.categoryCard}
                onPress={() => router.push(`/category/${category.name}`)}
              >
                <Image
                  source={{ uri: category.image }}
                  style={styles.categoryImage}
                />
                <View style={styles.categoryOverlay}>
                  <Text style={styles.categoryName}>{category.name}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Featured Collection */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Collection</Text>
            <TouchableOpacity onPress={() => router.push('/shop')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}
          >
            {featuredProducts.map((product) => (
              <TouchableOpacity
                key={product.id}
                style={styles.productCard}
                onPress={() => router.push(`/product/${product.id}`)}
              >
                <Image
                  source={{ uri: product.image }}
                  style={styles.productImage}
                />
                {product.hasAR && (
                  <View style={styles.arBadge}>
                    <Text style={styles.arBadgeText}>AR</Text>
                  </View>
                )}
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={styles.productCategory}>{product.category}</Text>
                  <View style={styles.priceContainer}>
                    <Text style={styles.productPrice}>${product.price}</Text>
                    <TouchableOpacity 
                      style={styles.tryOnButton}
                      onPress={() => router.push('/ar-tryon')}
                    >
                      <Text style={styles.tryOnText}>Try On</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Special Offers */}
        <View style={styles.offersSection}>
          <Text style={styles.sectionTitle}>Special Offers</Text>
          <View style={styles.offersGrid}>
            <TouchableOpacity style={styles.offerCard}>
              <View style={styles.offerBadge}>
                <Text style={styles.offerBadgeText}>30% OFF</Text>
              </View>
              <Text style={styles.offerTitle}>Summer Sale</Text>
              <Text style={styles.offerDesc}>On all dresses and tops</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.offerCard}>
              <View style={styles.offerBadge}>
                <Text style={styles.offerBadgeText}>FREE</Text>
              </View>
              <Text style={styles.offerTitle}>Free Shipping</Text>
              <Text style={styles.offerDesc}>On orders over $100</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Section */}
        <View style={styles.statsSection}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>40%</Text>
            <Text style={styles.statLabel}>Fewer Returns</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>95%</Text>
            <Text style={styles.statLabel}>Fit Accuracy</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>10K+</Text>
            <Text style={styles.statLabel}>Virtual Fittings</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/')}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/shop')}>
          <Text style={styles.navIcon}>🛍️</Text>
          <Text style={styles.navText}>Shop</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/ar-tryon')}>
          <View style={styles.arNavButton}>
            <Text style={styles.arNavIcon}>📱</Text>
          </View>
          <Text style={styles.navText}>AR Try-On</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/wishlist')}>
          <Text style={styles.navIcon}>❤️</Text>
          <Text style={styles.navText}>Wishlist</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/cart')}>
          <Text style={styles.navIcon}>🛒</Text>
          <Text style={styles.navText}>Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#A3A926" 
  },
  scrollView: { 
    flex: 1,
    marginBottom: 60 // Space for bottom nav
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    padding: 20,
    gap: 25,
  },
  headerLink: { 
    color: "#fff", 
    fontWeight: "600", 
    fontSize: 16,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  logoContainer: { 
    alignItems: "center", 
    marginTop: 10, 
    marginBottom: 10 
  },
  logo: { 
    width: 200, 
    height: 100 
  },
  hero: { 
    alignItems: "center", 
    marginBottom: 30, 
    paddingHorizontal: 20 
  },
  heroText: { 
    fontSize: 24, 
    fontWeight: "700", 
    color: "#fff",
    textAlign: "center",
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  heroSubtext: { 
    fontSize: 16, 
    color: "#F0F0D8",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 22,
  },
  arButton: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  arButtonText: {
    color: "#A3A926",
    fontSize: 16,
    fontWeight: "700",
  },
  section: { 
    marginBottom: 30, 
    paddingHorizontal: 20 
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  seeAllText: {
    color: "#F0F0D8",
    fontSize: 14,
    fontWeight: "600",
  },
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  categoryCard: {
    width: (width - 60) / 2,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#fff",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  categoryImage: { 
    width: "100%", 
    height: 120 
  },
  categoryOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 8,
  },
  categoryName: {
    textAlign: "center",
    fontWeight: "600",
    color: "#fff",
    fontSize: 14,
  },
  horizontalScroll: {
    flexDirection: "row",
  },
  productsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  productCard: {
    width: width * 0.65,
    backgroundColor: "#fff",
    borderRadius: 16,
    marginRight: 16,
    overflow: "hidden",
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  productImage: { 
    width: "100%", 
    height: 180 
  },
  arBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "#8B8A1F",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#FFFFFF",
  },
  arBadgeText: { 
    color: "#fff", 
    fontSize: 10, 
    fontWeight: "bold" 
  },
  productInfo: { 
    padding: 12 
  },
  productName: { 
    fontSize: 16, 
    fontWeight: "600", 
    color: "#2D2D2D",
    marginBottom: 4,
  },
  productCategory: { 
    fontSize: 12, 
    color: "#666",
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  productPrice: { 
    fontSize: 18, 
    fontWeight: "bold", 
    color: "#8B8A1F" 
  },
  tryOnButton: {
    backgroundColor: "#8B8A1F",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  tryOnText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  offersSection: {
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  offersGrid: {
    flexDirection: "row",
    gap: 16,
  },
  offerCard: {
    flex: 1,
    backgroundColor: "#8B8A1F",
    borderRadius: 16,
    padding: 20,
    position: "relative",
    borderWidth: 2,
    borderColor: "#C8C83D",
  },
  offerBadge: {
    position: "absolute",
    top: -10,
    right: 12,
    backgroundColor: "#FF6B6B",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  offerBadgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  offerTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
  },
  offerDesc: {
    fontSize: 12,
    color: "#F0F0D8",
  },
  statsSection: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#8B8A1F",
    marginHorizontal: 20,
    marginBottom: 30,
    paddingVertical: 25,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#C8C83D",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: "#F0F0D8",
    textAlign: "center",
    fontWeight: "600",
  },
  // Bottom Navigation Styles
  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#000000",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderTopWidth: 1,
    borderTopColor: "#333",
    height: 60,
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  navIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  arNavButton: {
    backgroundColor: "#A3A926",
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  arNavIcon: {
    fontSize: 18,
    color: "#000",
  },
  navText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "500",
  },
});