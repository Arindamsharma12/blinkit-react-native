import React, { useRef, useState } from "react";
import {
  Animated,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
// import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from "@expo/vector-icons";

export default function Index() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedTab, setSelectedTab] = useState("Home");
  const scrollY = useRef(new Animated.Value(0)).current;

  const categories = [
    { id: "All", name: "All", icon: "bag-outline" },
    { id: "Festivals", name: "Festivals", icon: "flame-outline" },
    { id: "Electronics", name: "Electronics", icon: "headset-outline" },
    { id: "Beauty", name: "Beauty", icon: "brush-outline" },
    { id: "Kids", name: "Kids", icon: "baby-outline" },
    { id: "Dairy", name: "Dairy", icon: "water-outline" },
  ];

  const bottomTabs = [
    { id: "Home", name: "Home", icon: "home-outline", activeIcon: "home" },
    {
      id: "OrderAgain",
      name: "Order Again",
      icon: "bag-outline",
      activeIcon: "bag",
    },
    {
      id: "Categories",
      name: "Categories",
      icon: "grid-outline",
      activeIcon: "grid",
    },
    { id: "Print", name: "Print", icon: "print-outline", activeIcon: "print" },
    {
      id: "Profile",
      name: "Profile",
      icon: "person-outline",
      activeIcon: "person",
    },
  ];

  const festiveCategories = [
    {
      id: 1,
      title: "Dandiya Nights",
      image: "🎭",
      items: ["Dandiya Sticks", "Lipstick", "Jhumka Earrings"],
    },
    {
      id: 2,
      title: "Kanjak Corner",
      image: "🎁",
      items: ["TATA Sampann Chana", "Frooti", "DOMS Stationery"],
    },
    {
      id: 3,
      title: "Fasting Essentials",
      image: "🌾",
      items: ["Pansari Atta", "Farmley Dry Fruits"],
    },
  ];

  const topPicks = [
    {
      id: 1,
      name: "Dandiya Sticks",
      price: "₹199",
      image: require("../assets/dandiya.png"),
      tag: "Bestseller",
    },
    {
      id: 2,
      name: "Men's Kurta",
      price: "₹899",
      image: require("../assets/kurta.jpg"),
      tag: null,
    },
    {
      id: 3,
      name: "Parle-G Biscuits",
      price: "₹45",
      image: require("../assets/parleg.jpeg"),
      tag: null,
    },
    { id: 4, name: "Disposable Plates", price: "₹89", image: "🍽️", tag: null },
  ];

  const headerTranslateY = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, -50],
    extrapolate: "clamp",
  });

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0.8],
    extrapolate: "clamp",
  });

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />
      {/* Background Image */}
      <Image
        source={require("../assets/background-image.png")}
        className="absolute w-full h-full"
        resizeMode="cover"
      />

      {/* Header Section with Animation */}
      <Animated.View
        style={{
          transform: [{ translateY: headerTranslateY }],
          opacity: headerOpacity,
        }}
        className="px-4 pt-8 pb-4 z-10"
      >
        {/* App Header */}
        <View className="flex-row justify-between items-center mb-4">
          <View>
            <Text className="text-gray-800 text-lg font-bold">Blinkit in</Text>
            <Text className="text-gray-800 text-2xl font-bold">8 minutes</Text>
          </View>
          <View className="flex-row items-center space-x-3">
            <View className="flex-row items-center bg-gray-800/20 rounded-full px-3 py-1">
              <Ionicons name="wallet-outline" size={16} color="#1f2937" />
              <Text className="text-gray-800 text-sm ml-1">₹0</Text>
            </View>
            <Ionicons name="person-circle-outline" size={32} color="#1f2937" />
          </View>
        </View>

        {/* Location */}
        <View className="flex-row items-center mb-4">
          <Ionicons name="location-outline" size={20} color="#1f2937" />
          <Text className="text-gray-800 text-base ml-2">
            HOME - Floor 3rd, 8/138
          </Text>
          <Ionicons name="chevron-down" size={16} color="#1f2937" />
        </View>

        {/* Search Bar */}
        <View className="bg-white rounded-lg flex-row items-center px-4 py-3 mb-4">
          <Ionicons name="search" size={20} color="#666" />
          <TextInput
            placeholder="Search 'kanjak gift'"
            className="flex-1 ml-3 text-base"
            placeholderTextColor="#666"
          />
          <Ionicons name="mic" size={20} color="#666" />
        </View>
      </Animated.View>

      {/* Main Content */}
      <Animated.ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
      >
        {/* Category Tabs */}
        <View className="px-4 mb-4">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="flex-row"
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                onPress={() => setSelectedCategory(category.id)}
                className={`mr-4 px-4 py-2 rounded-full ${
                  selectedCategory === category.id
                    ? "bg-yellow-400"
                    : "bg-gray-800/20"
                }`}
              >
                <View className="flex-row items-center">
                  <Ionicons
                    name={category.icon as any}
                    size={16}
                    color={
                      selectedCategory === category.id ? "#000" : "#1f2937"
                    }
                  />
                  <Text
                    className={`ml-2 text-sm font-medium ${
                      selectedCategory === category.id
                        ? "text-black"
                        : "text-gray-800"
                    }`}
                  >
                    {category.name}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
        {/* Festive Banner */}
        <View className="px-4 mb-6">
          <View className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg p-4">
            <Text className="text-center text-black text-sm font-medium mb-2">
              POWERED BY
            </Text>
            <View className="flex-row justify-center items-center space-x-6">
              <Image
                source={require("../assets/amazon.png")}
                className="w-16 h-8"
                resizeMode="contain"
              />
              <Image
                source={require("../assets/myntra.png")}
                className="w-16 h-8"
                resizeMode="contain"
              />
            </View>
          </View>
        </View>

        {/* Festive Categories */}
        <View className="px-4 mb-6">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {festiveCategories.map((category) => (
              <View
                key={category.id}
                className="bg-white rounded-lg p-4 mr-4 w-40 shadow-sm"
              >
                <Text className="text-2xl mb-2">{category.image}</Text>
                <Text className="text-black font-bold text-sm mb-2">
                  {category.title}
                </Text>
                <Text className="text-gray-600 text-xs">
                  {category.items.join(", ")}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Bank Offers */}
        <View className="px-4 mb-6">
          <View className="flex-row items-center justify-center mb-3">
            <Ionicons name="star" size={16} color="#FFD700" />
            <Text className="text-gray-800 text-lg font-bold mx-2">
              BANK OFFERS
            </Text>
            <Ionicons name="star" size={16} color="#FFD700" />
          </View>
          <View className="flex-row space-x-6">
            <View className="bg-white rounded-lg p-3 flex-1">
              <Text className="text-green-600 font-bold text-lg">
                FLAT 10% OFF*
              </Text>
              <Text className="text-gray-600 text-xs">
                On orders above ₹1499 with Axis Bank Credit Cards
              </Text>
              <View className="flex-row items-center justify-between mt-2">
                <Text className="text-blue-600 font-bold text-sm">
                  Axis Bank
                </Text>
                <Ionicons name="chevron-forward" size={16} color="#666" />
              </View>
            </View>
            <View className="bg-white rounded-lg p-3 flex-1">
              <Text className="text-green-600 font-bold text-lg">
                FLAT 5% OFF*
              </Text>
              <Text className="text-gray-600 text-xs">
                On orders above ₹1999 with Amazon Pay ICICI Bank Credit Cards
              </Text>
              <View className="flex-row items-center justify-between mt-2">
                <Text className="text-orange-600 font-bold text-sm">
                  Amazon Pay
                </Text>
                <Ionicons name="chevron-forward" size={16} color="#666" />
              </View>
            </View>
          </View>
        </View>

        {/* Top Festive Picks */}
        <View className="px-4 mb-20">
          <View className="flex-row items-center mb-4">
            <Ionicons name="leaf" size={20} color="#4CAF50" />
            <Text className="text-gray-800 text-lg font-bold ml-2">
              TOP FESTIVE PICKS
            </Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {topPicks.map((item) => (
              <View
                key={item.id}
                className="bg-white rounded-lg p-3 mr-4 w-36 shadow-sm"
              >
                {item.tag && (
                  <View className="absolute top-1 left-1 bg-red-500 rounded px-1 py-0.5 z-20">
                    <Text className="text-white text-xs font-bold">
                      {item.tag}
                    </Text>
                  </View>
                )}
                <View className="absolute top-1 right-1 z-20 bg-white/80 rounded-full p-1">
                  <Ionicons name="heart-outline" size={16} color="#666" />
                </View>
                <View className="h-24 w-full items-center justify-center mb-2">
                  {typeof item.image === "string" ? (
                    <Text className="text-3xl text-center">{item.image}</Text>
                  ) : (
                    <Image
                      source={item.image}
                      className="h-24 w-full"
                      resizeMode="cover"
                    />
                  )}
                </View>
                <Text className="text-black font-medium text-sm mb-1">
                  {item.name}
                </Text>
                <Text className="text-gray-600 text-xs mb-2">
                  1 pair • 15&ldquo;
                </Text>
                <TouchableOpacity className="bg-yellow-400 rounded px-3 py-1">
                  <Text className="text-black text-xs font-bold text-center">
                    ADD
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>
      </Animated.ScrollView>

      {/* Bottom Navigation */}
      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 rounded-t-3xl">
        <View className="flex-row justify-around py-2">
          {bottomTabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              onPress={() => setSelectedTab(tab.id)}
              className="items-center py-2"
            >
              <Ionicons
                name={
                  selectedTab === tab.id
                    ? (tab.activeIcon as any)
                    : (tab.icon as any)
                }
                size={24}
                color={selectedTab === tab.id ? "#FFD700" : "#666"}
              />
              <Text
                className={`text-xs mt-1 ${
                  selectedTab === tab.id ? "text-yellow-500" : "text-gray-600"
                }`}
              >
                {tab.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}
