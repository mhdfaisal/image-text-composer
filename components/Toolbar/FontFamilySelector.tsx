"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import { GOOGLE_FONTS, FONT_CATEGORIES, type FontCategory } from "@/data/googleFonts";
import { useFontLoader } from "@/hooks/useFontLoader";

const FontFamilySelector: React.FC = () => {
  const { textProperties, setTextProperty } = useCanvasStore();
  const currentFont = textProperties.fontFamily;
  const { loadFont, isFontLoaded, isFontLoading } = useFontLoader();
  
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<FontCategory>("all");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Filter fonts based on search and category
  const filteredFonts = useMemo(() => {
    return GOOGLE_FONTS.filter((font) => {
      const matchesSearch = font.display.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "all" || font.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  // Load current font on mount
  useEffect(() => {
    if (currentFont) {
      loadFont({ family: currentFont });
    }
  }, [currentFont, loadFont]);

  const handleFontChange = (fontFamily: string) => {
    setTextProperty("fontFamily", fontFamily);
    loadFont({ family: fontFamily });
    setIsDropdownOpen(false);
  };

  const handleFontSelect = (font: string) => {
    // Load font before applying it
    loadFont({
      family: font,
      onLoaded: () => handleFontChange(font),
      onError: () => {
        console.warn(`Failed to load font: ${font}`);
        // Still apply the font even if loading fails
        handleFontChange(font);
      }
    });
  };

  const currentFontData = GOOGLE_FONTS.find(f => f.family === currentFont);

  return (
    <div className="relative">
      {/* Current Font Display */}
      <button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="w-full border border-gray-300 rounded p-2 text-left focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white hover:bg-gray-50 flex items-center justify-between"
        style={{ fontFamily: currentFont }}
        title={`Current font: ${currentFontData?.display || currentFont || "Select Font"}`}
      >
        <span className="truncate">
          {currentFontData?.display || currentFont || "Select Font"}
        </span>
        <svg 
          className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown */}
      {isDropdownOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-96 overflow-hidden">
          {/* Search and Filter */}
          <div className="p-3 border-b border-gray-200 space-y-2">
            <input
              type="text"
              placeholder="Search fonts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
            />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as FontCategory)}
              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
            >
              {FONT_CATEGORIES.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>

          {/* Font List */}
          <div className="max-h-64 overflow-y-auto">
            {filteredFonts.length === 0 ? (
              <div className="p-3 text-sm text-gray-500 text-center">
                No fonts found matching your criteria
              </div>
            ) : (
              filteredFonts.map((font) => (
                <button
                  key={font.family}
                  onClick={() => handleFontSelect(font.family)}
                  className={`w-full px-3 py-2 text-left hover:bg-gray-100 focus:bg-gray-100 focus:outline-none flex items-center justify-between ${
                    currentFont === font.family ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                  style={{ fontFamily: isFontLoaded(font.family) ? font.family : 'inherit' }}
                >
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{font.display}</div>
                    <div className="text-xs text-gray-500 capitalize">{font.category}</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {isFontLoading(font.family) && (
                      <div className="w-3 h-3 border border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
                    )}
                    {currentFont === font.family && (
                      <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}

      {/* Click outside to close */}
      {isDropdownOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsDropdownOpen(false)}
        />
      )}
    </div>
  );
};

export default FontFamilySelector;
