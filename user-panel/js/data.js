/**
 * data.js - Dummy Data Initialization
 * Seeds localStorage with sample users, vendor items, and counters.
 * Runs once on first visit; never overwrites existing data.
 */
(function () {
  // --- Seed Users ---
  if (!localStorage.getItem("users")) {
    var users = [
      { username: "user1", password: "user123", name: "User One", email: "user1@example.com", role: "user" },
      { username: "user2", password: "user123", name: "User Two", email: "user2@example.com", role: "user" }
    ];
    localStorage.setItem("users", JSON.stringify(users));
  }

  // --- Seed Vendor Items ---
  if (!localStorage.getItem("vendorItems")) {
    var items = [
      // Catering
      { id: 1, name: "Buffet Package",   price: 500,  category: "Catering",   vendor: "vendor1", image: "" },
      { id: 2, name: "Snack Platter",    price: 200,  category: "Catering",   vendor: "vendor1", image: "" },
      { id: 3, name: "Beverage Station", price: 300,  category: "Catering",   vendor: "vendor1", image: "" },
      { id: 4, name: "Dessert Table",    price: 400,  category: "Catering",   vendor: "vendor1", image: "" },
      // Florist
      { id: 5, name: "Rose Bouquet",     price: 150,  category: "Florist",    vendor: "vendor2", image: "" },
      { id: 6, name: "Lily Arrangement", price: 250,  category: "Florist",    vendor: "vendor2", image: "" },
      { id: 7, name: "Table Centerpiece",price: 350,  category: "Florist",    vendor: "vendor2", image: "" },
      { id: 8, name: "Flower Garland",   price: 180,  category: "Florist",    vendor: "vendor2", image: "" },
      // Decoration
      { id: 9,  name: "Balloon Arch",    price: 600,  category: "Decoration", vendor: "vendor1", image: "" },
      { id: 10, name: "Banner Set",      price: 100,  category: "Decoration", vendor: "vendor1", image: "" },
      { id: 11, name: "Stage Setup",     price: 1500, category: "Decoration", vendor: "vendor1", image: "" },
      { id: 12, name: "Photo Booth",     price: 800,  category: "Decoration", vendor: "vendor2", image: "" },
      // Lighting
      { id: 13, name: "LED String Lights", price: 200,  category: "Lighting", vendor: "vendor2", image: "" },
      { id: 14, name: "Spotlight Set",     price: 450,  category: "Lighting", vendor: "vendor2", image: "" },
      { id: 15, name: "Disco Ball",        price: 300,  category: "Lighting", vendor: "vendor1", image: "" },
      { id: 16, name: "Lantern Pack",      price: 250,  category: "Lighting", vendor: "vendor1", image: "" }
    ];
    localStorage.setItem("vendorItems", JSON.stringify(items));
  }

  // --- Seed Counters ---
  if (!localStorage.getItem("nextOrderId")) {
    localStorage.setItem("nextOrderId", "1");
  }

  // --- Seed empty arrays if not present ---
  if (!localStorage.getItem("userCart")) {
    localStorage.setItem("userCart", JSON.stringify([]));
  }
  if (!localStorage.getItem("orders")) {
    localStorage.setItem("orders", JSON.stringify([]));
  }
})();
