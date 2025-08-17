"use client";

import React, { useMemo, useEffect } from "react";
import Select from "react-select";
import { useCanvasStore } from "@/stores/canvasStore";
import { GOOGLE_FONTS } from "@/data/googleFonts";
import { useFontLoader } from "@/hooks/useFontLoader";

const FontFamilySelector: React.FC = () => {
  const { textProperties, setTextProperty } = useCanvasStore();
  const currentFont = textProperties.fontFamily;
  const { loadFont } = useFontLoader();

  const fontOptions = useMemo(() => {
    return GOOGLE_FONTS.map((font) => ({
      value: font.family,
      label: font.display,
    }));
  }, []);

  // Load current font on mount
  useEffect(() => {
    if (currentFont) {
      loadFont({ family: currentFont });
    }
  }, [currentFont, loadFont]);

  const handleFontChange = (
    selectedOption: { value: string; label: string } | null
  ) => {
    if (selectedOption) {
      const fontFamily = selectedOption.value;
      loadFont({
        family: fontFamily,
        onLoaded: () => setTextProperty("fontFamily", fontFamily),
        onError: () => {
          console.warn(`Failed to load font: ${fontFamily}`);
          // Still apply the font even if loading fails
          setTextProperty("fontFamily", fontFamily);
        },
      });
    }
  };

  const currentValue = fontOptions.find(
    (option) => option.value === currentFont
  );

  return (
    <Select
      value={currentValue}
      onChange={handleFontChange}
      options={fontOptions}
      isSearchable={true}
      placeholder="Select Font"
      className="w-50"
    />
  );
};

export default FontFamilySelector;
