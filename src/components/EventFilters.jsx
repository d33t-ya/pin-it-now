import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { DollarSign, Users, ChevronDown, ChevronUp, SlidersHorizontal } from "lucide-react";

const categories = [
  { id: "all", label: "All Events", emoji: "✨" },
  { id: "pet_friendly", label: "Pet Friendly", emoji: "🐾" },
  { id: "music", label: "Music", emoji: "🎶" },
  { id: "food", label: "Food", emoji: "🍔" },
  { id: "garage_sale", label: "Garage Sales", emoji: "🛍️" },
  { id: "religious", label: "Religious", emoji: "🙏" },
  { id: "sports", label: "Sports", emoji: "⚽" },
  { id: "arts", label: "Arts", emoji: "🎨" },
  { id: "community", label: "Community", emoji: "🤝" }
];

export default function EventFilters({ 
  selectedCategory, 
  onCategoryChange,
  dateRange,
  onDateRangeChange,
  priceFilter,
  onPriceFilterChange,
  ageRangeFilter,
  onAgeRangeFilterChange
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full">
      {/* Filter Toggle Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="outline"
        className="w-full clay-card rounded-2xl border-none h-12 flex items-center justify-between"
      >
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          <span className="font-medium text-gray-700 dark:text-gray-300">Filters</span>
        </div>
        {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
      </Button>

      {/* Collapsible Filter Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="clay-card rounded-3xl p-6 space-y-6 mt-4">
              {/* Categories */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Categories</h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <Badge
                      key={cat.id}
                      onClick={() => onCategoryChange(cat.id)}
                      className={`cursor-pointer rounded-2xl px-4 py-2 transition-all duration-300 ${
                        selectedCategory === cat.id
                          ? 'clay-button text-white border-none'
                          : 'bg-white/80 dark:bg-slate-800/50 text-gray-700 dark:text-gray-300 border border-purple-200 dark:border-purple-700 hover:border-purple-400 dark:hover:border-purple-500'
                      }`}
                    >
                      <span className="mr-1">{cat.emoji}</span>
                      {cat.label}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Date Range */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Date Range</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">From</Label>
                    <Input
                      type="date"
                      value={dateRange.from}
                      onChange={(e) => onDateRangeChange({ ...dateRange, from: e.target.value })}
                      className="mt-1 rounded-2xl"
                    />
                  </div>
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">To</Label>
                    <Input
                      type="date"
                      value={dateRange.to}
                      onChange={(e) => onDateRangeChange({ ...dateRange, to: e.target.value })}
                      className="mt-1 rounded-2xl"
                    />
                  </div>
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Price
                </h3>
                <div className="flex flex-wrap gap-2">
                  <Badge
                    onClick={() => onPriceFilterChange("all")}
                    className={`cursor-pointer rounded-2xl px-4 py-2 transition-all ${
                      priceFilter === "all"
                        ? 'clay-button text-white border-none'
                        : 'bg-white/80 dark:bg-slate-800/50 text-gray-700 dark:text-gray-300 border border-purple-200 dark:border-purple-700 hover:border-purple-400'
                    }`}
                  >
                    All
                  </Badge>
                  <Badge
                    onClick={() => onPriceFilterChange("free")}
                    className={`cursor-pointer rounded-2xl px-4 py-2 transition-all ${
                      priceFilter === "free"
                        ? 'clay-button text-white border-none'
                        : 'bg-white/80 dark:bg-slate-800/50 text-gray-700 dark:text-gray-300 border border-purple-200 dark:border-purple-700 hover:border-purple-400'
                    }`}
                  >
                    Free Only
                  </Badge>
                  <Badge
                    onClick={() => onPriceFilterChange("paid")}
                    className={`cursor-pointer rounded-2xl px-4 py-2 transition-all ${
                      priceFilter === "paid"
                        ? 'clay-button text-white border-none'
                        : 'bg-white/80 dark:bg-slate-800/50 text-gray-700 dark:text-gray-300 border border-purple-200 dark:border-purple-700 hover:border-purple-400'
                    }`}
                  >
                    Paid Only
                  </Badge>
                </div>
              </div>

              {/* Age Range Filter */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Age Range
                </h3>
                <Select value={ageRangeFilter} onValueChange={onAgeRangeFilterChange}>
                  <SelectTrigger className="rounded-2xl">
                    <SelectValue placeholder="All ages" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Ages</SelectItem>
                    <SelectItem value="all_ages">All Ages Events</SelectItem>
                    <SelectItem value="family_friendly">Family Friendly</SelectItem>
                    <SelectItem value="13+">Ages 13+</SelectItem>
                    <SelectItem value="18+">Ages 18+</SelectItem>
                    <SelectItem value="21+">Ages 21+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}