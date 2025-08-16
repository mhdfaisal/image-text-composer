import { useCallback, useRef, useEffect, useState } from "react";

interface FontLoaderConfig {
  family: string;
  onLoaded?: () => void;
  onError?: () => void;
}

export const useFontLoader = () => {
  const loadedFonts = useRef<Set<string>>(new Set());
  const loadingFonts = useRef<Set<string>>(new Set());
  const [isClient, setIsClient] = useState(false);

  // Ensure we only run on the client side
  useEffect(() => {
    setIsClient(true);
  }, []);

  const loadFont = useCallback(
    ({ family, onLoaded, onError }: FontLoaderConfig) => {
      // Skip if not on client side
      if (!isClient || typeof window === "undefined") {
        onLoaded?.();
        return;
      }

      // Skip if already loaded
      if (loadedFonts.current.has(family)) {
        onLoaded?.();
        return;
      }

      // Skip if currently loading
      if (loadingFonts.current.has(family)) {
        return;
      }

      // Skip system fonts as they don't need to be loaded
      const systemFonts = [
        "Arial",
        "Helvetica",
        "Verdana",
        "Times New Roman",
        "Courier New",
        "Georgia",
      ];
      if (systemFonts.includes(family)) {
        loadedFonts.current.add(family);
        onLoaded?.();
        return;
      }

      loadingFonts.current.add(family);

      import("webfontloader")
        .then((WebFont) => {
          WebFont.default.load({
            google: {
              families: [family + ":400,700"], // Load regular and bold weights
            },
            active: () => {
              loadedFonts.current.add(family);
              loadingFonts.current.delete(family);
              onLoaded?.();
            },
            inactive: () => {
              loadingFonts.current.delete(family);
              onError?.();
            },
            fontactive: (familyName) => {
              if (familyName === family) {
                loadedFonts.current.add(family);
                loadingFonts.current.delete(family);
                onLoaded?.();
              }
            },
            fontinactive: (familyName) => {
              if (familyName === family) {
                loadingFonts.current.delete(family);
                onError?.();
              }
            },
          });
        })
        .catch((error) => {
          console.error("Failed to load WebFont:", error);
          loadingFonts.current.delete(family);
          onError?.();
        });
    },
    [isClient]
  );

  const isFontLoaded = useCallback((family: string) => {
    return loadedFonts.current.has(family);
  }, []);

  const isFontLoading = useCallback((family: string) => {
    return loadingFonts.current.has(family);
  }, []);

  return {
    loadFont,
    isFontLoaded,
    isFontLoading,
  };
};
