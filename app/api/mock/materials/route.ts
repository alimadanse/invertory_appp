import { NextResponse } from "next/server";
import { Material } from "@/types";

const materials: Material[] = [
  {
    id: "beans",
    name: "Coffee Beans",
    base_unit: "g",
    current_stock: 5000,
    min_stock: 1500,
    is_active: 1
  },
  {
    id: "milk",
    name: "Whole Milk",
    base_unit: "ml",
    current_stock: 8000,
    min_stock: 2000,
    is_active: 1
  },
  {
    id: "syrup",
    name: "Vanilla Syrup",
    base_unit: "ml",
    current_stock: 1500,
    min_stock: 500,
    is_active: 1
  },
  {
    id: "chocolate",
    name: "Chocolate Sauce",
    base_unit: "ml",
    current_stock: 1200,
    min_stock: 300,
    is_active: 1
  },
  {
    id: "bread",
    name: "Ciabatta Bread",
    base_unit: "piece",
    current_stock: 40,
    min_stock: 10,
    is_active: 1
  },
  {
    id: "pesto",
    name: "Basil Pesto",
    base_unit: "g",
    current_stock: 900,
    min_stock: 200,
    is_active: 1
  },
  {
    id: "greens",
    name: "Mixed Greens",
    base_unit: "g",
    current_stock: 1000,
    min_stock: 300,
    is_active: 1
  }
];

export async function GET() {
  return NextResponse.json(materials);
}
