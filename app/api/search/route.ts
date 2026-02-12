import { NextRequest, NextResponse } from "next/server";
import { searchProducts, getAllProducts } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get("q") || "";
    const category = searchParams.get("category") || "";

    let products;
    
    if (query.trim() === "") {
      // If no query, return all products (optionally filtered by category)
      products = getAllProducts(category || undefined);
    } else {
      // Search with query and optional category filter
      products = searchProducts(query, category || undefined);
    }

    return NextResponse.json({
      success: true,
      products,
      count: products.length
    });
  } catch (error) {
    console.error("Search API error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to search products" },
      { status: 500 }
    );
  }
}
