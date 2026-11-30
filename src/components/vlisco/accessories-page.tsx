"use client";

import { useState } from "react";
import { accessories } from "@/lib/catalogue";
import { ProductCard } from "./product-card";
export function AccessoriesPage() {
  const [filter, setFilter] = useState("All"); const [sort, setSort] = useState("featured");
  const visible = accessories.filter(p => filter === "All" || p.category === filter).sort((a,b) => sort === "low" ? a.price-b.price : sort === "high" ? b.price-a.price : 0);
  return <><div className="page-intro"><p className="eyebrow">Small objects. Original stories.</p><h1>Accessories.</h1><p>Iconic Vlisco motifs, reimagined for the everyday. Discover thoughtful gifts and distinctive pieces to make your own.</p></div><section className="section pt-3"><div className="catalogue-toolbar"><span>{visible.length} designs</span><div className="flex flex-wrap gap-6"><label>Category <select aria-label="Filter accessories" value={filter} onChange={e=>setFilter(e.target.value)}>{["All", "Hand fans", "Charms", "Pins", "Stationery"].map(c=><option key={c}>{c}</option>)}</select></label><label>Sort <select aria-label="Sort accessories" value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div></div><div className="product-grid">{visible.map(p=><ProductCard key={p.id} product={p}/>)}</div><p className="text-[10px] text-muted-foreground mt-10">Official collection prices in USD. Availability may change; sold-out pieces can still be tried in this demonstration.</p></section></>;
}