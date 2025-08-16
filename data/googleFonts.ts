export interface GoogleFont {
  family: string;
  display: string;
  category: 'serif' | 'sans-serif' | 'display' | 'handwriting' | 'monospace';
  variants: string[];
  subsets: string[];
}

export const GOOGLE_FONTS: GoogleFont[] = [
  // Sans-serif fonts
  { family: 'Roboto', display: 'Roboto', category: 'sans-serif', variants: ['100', '300', '400', '500', '700', '900'], subsets: ['latin', 'latin-ext'] },
  { family: 'Open Sans', display: 'Open Sans', category: 'sans-serif', variants: ['300', '400', '500', '600', '700', '800'], subsets: ['latin', 'latin-ext'] },
  { family: 'Lato', display: 'Lato', category: 'sans-serif', variants: ['100', '300', '400', '700', '900'], subsets: ['latin', 'latin-ext'] },
  { family: 'Montserrat', display: 'Montserrat', category: 'sans-serif', variants: ['100', '200', '300', '400', '500', '600', '700', '800', '900'], subsets: ['latin', 'latin-ext'] },
  { family: 'Source Sans Pro', display: 'Source Sans Pro', category: 'sans-serif', variants: ['200', '300', '400', '600', '700', '900'], subsets: ['latin', 'latin-ext'] },
  { family: 'Poppins', display: 'Poppins', category: 'sans-serif', variants: ['100', '200', '300', '400', '500', '600', '700', '800', '900'], subsets: ['latin', 'latin-ext'] },
  { family: 'Raleway', display: 'Raleway', category: 'sans-serif', variants: ['100', '200', '300', '400', '500', '600', '700', '800', '900'], subsets: ['latin', 'latin-ext'] },
  { family: 'Ubuntu', display: 'Ubuntu', category: 'sans-serif', variants: ['300', '400', '500', '700'], subsets: ['latin', 'latin-ext'] },
  { family: 'Nunito', display: 'Nunito', category: 'sans-serif', variants: ['200', '300', '400', '500', '600', '700', '800', '900'], subsets: ['latin', 'latin-ext'] },
  { family: 'PT Sans', display: 'PT Sans', category: 'sans-serif', variants: ['400', '700'], subsets: ['latin', 'latin-ext'] },
  { family: 'Inter', display: 'Inter', category: 'sans-serif', variants: ['100', '200', '300', '400', '500', '600', '700', '800', '900'], subsets: ['latin', 'latin-ext'] },
  { family: 'Work Sans', display: 'Work Sans', category: 'sans-serif', variants: ['100', '200', '300', '400', '500', '600', '700', '800', '900'], subsets: ['latin', 'latin-ext'] },
  { family: 'Fira Sans', display: 'Fira Sans', category: 'sans-serif', variants: ['100', '200', '300', '400', '500', '600', '700', '800', '900'], subsets: ['latin', 'latin-ext'] },
  { family: 'Oxygen', display: 'Oxygen', category: 'sans-serif', variants: ['300', '400', '700'], subsets: ['latin', 'latin-ext'] },
  { family: 'Noto Sans', display: 'Noto Sans', category: 'sans-serif', variants: ['100', '200', '300', '400', '500', '600', '700', '800', '900'], subsets: ['latin', 'latin-ext'] },

  // Serif fonts
  { family: 'Merriweather', display: 'Merriweather', category: 'serif', variants: ['300', '400', '700', '900'], subsets: ['latin', 'latin-ext'] },
  { family: 'Playfair Display', display: 'Playfair Display', category: 'serif', variants: ['400', '500', '600', '700', '800', '900'], subsets: ['latin', 'latin-ext'] },
  { family: 'Lora', display: 'Lora', category: 'serif', variants: ['400', '500', '600', '700'], subsets: ['latin', 'latin-ext'] },
  { family: 'PT Serif', display: 'PT Serif', category: 'serif', variants: ['400', '700'], subsets: ['latin', 'latin-ext'] },
  { family: 'Source Serif Pro', display: 'Source Serif Pro', category: 'serif', variants: ['200', '300', '400', '600', '700', '900'], subsets: ['latin', 'latin-ext'] },
  { family: 'Crimson Text', display: 'Crimson Text', category: 'serif', variants: ['400', '600', '700'], subsets: ['latin', 'latin-ext'] },
  { family: 'Georgia', display: 'Georgia', category: 'serif', variants: ['400', '700'], subsets: ['latin'] },
  { family: 'Times New Roman', display: 'Times New Roman', category: 'serif', variants: ['400', '700'], subsets: ['latin'] },
  { family: 'Libre Baskerville', display: 'Libre Baskerville', category: 'serif', variants: ['400', '700'], subsets: ['latin', 'latin-ext'] },
  { family: 'Cormorant Garamond', display: 'Cormorant Garamond', category: 'serif', variants: ['300', '400', '500', '600', '700'], subsets: ['latin', 'latin-ext'] },
  { family: 'EB Garamond', display: 'EB Garamond', category: 'serif', variants: ['400', '500', '600', '700', '800'], subsets: ['latin', 'latin-ext'] },
  { family: 'Spectral', display: 'Spectral', category: 'serif', variants: ['200', '300', '400', '500', '600', '700', '800'], subsets: ['latin', 'latin-ext'] },

  // Display fonts
  { family: 'Oswald', display: 'Oswald', category: 'display', variants: ['200', '300', '400', '500', '600', '700'], subsets: ['latin', 'latin-ext'] },
  { family: 'Bebas Neue', display: 'Bebas Neue', category: 'display', variants: ['400'], subsets: ['latin', 'latin-ext'] },
  { family: 'Anton', display: 'Anton', category: 'display', variants: ['400'], subsets: ['latin', 'latin-ext'] },
  { family: 'Fredoka One', display: 'Fredoka One', category: 'display', variants: ['400'], subsets: ['latin', 'latin-ext'] },
  { family: 'Lobster', display: 'Lobster', category: 'display', variants: ['400'], subsets: ['latin', 'latin-ext'] },
  { family: 'Pacifico', display: 'Pacifico', category: 'display', variants: ['400'], subsets: ['latin', 'latin-ext'] },
  { family: 'Righteous', display: 'Righteous', category: 'display', variants: ['400'], subsets: ['latin', 'latin-ext'] },
  { family: 'Bangers', display: 'Bangers', category: 'display', variants: ['400'], subsets: ['latin', 'latin-ext'] },
  { family: 'Russo One', display: 'Russo One', category: 'display', variants: ['400'], subsets: ['latin', 'latin-ext'] },
  { family: 'Alfa Slab One', display: 'Alfa Slab One', category: 'display', variants: ['400'], subsets: ['latin', 'latin-ext'] },

  // Handwriting fonts
  { family: 'Dancing Script', display: 'Dancing Script', category: 'handwriting', variants: ['400', '500', '600', '700'], subsets: ['latin', 'latin-ext'] },
  { family: 'Indie Flower', display: 'Indie Flower', category: 'handwriting', variants: ['400'], subsets: ['latin'] },
  { family: 'Kalam', display: 'Kalam', category: 'handwriting', variants: ['300', '400', '700'], subsets: ['latin', 'latin-ext'] },
  { family: 'Caveat', display: 'Caveat', category: 'handwriting', variants: ['400', '500', '600', '700'], subsets: ['latin', 'latin-ext'] },
  { family: 'Amatic SC', display: 'Amatic SC', category: 'handwriting', variants: ['400', '700'], subsets: ['latin', 'latin-ext'] },
  { family: 'Satisfy', display: 'Satisfy', category: 'handwriting', variants: ['400'], subsets: ['latin'] },
  { family: 'Shadows Into Light', display: 'Shadows Into Light', category: 'handwriting', variants: ['400'], subsets: ['latin'] },
  { family: 'Patrick Hand', display: 'Patrick Hand', category: 'handwriting', variants: ['400'], subsets: ['latin', 'latin-ext'] },

  // Monospace fonts
  { family: 'Roboto Mono', display: 'Roboto Mono', category: 'monospace', variants: ['100', '200', '300', '400', '500', '600', '700'], subsets: ['latin', 'latin-ext'] },
  { family: 'Source Code Pro', display: 'Source Code Pro', category: 'monospace', variants: ['200', '300', '400', '500', '600', '700', '800', '900'], subsets: ['latin', 'latin-ext'] },
  { family: 'Fira Code', display: 'Fira Code', category: 'monospace', variants: ['300', '400', '500', '600', '700'], subsets: ['latin', 'latin-ext'] },
  { family: 'JetBrains Mono', display: 'JetBrains Mono', category: 'monospace', variants: ['100', '200', '300', '400', '500', '600', '700', '800'], subsets: ['latin', 'latin-ext'] },
  { family: 'Inconsolata', display: 'Inconsolata', category: 'monospace', variants: ['200', '300', '400', '500', '600', '700', '800', '900'], subsets: ['latin', 'latin-ext'] },
  { family: 'Space Mono', display: 'Space Mono', category: 'monospace', variants: ['400', '700'], subsets: ['latin', 'latin-ext'] },
  { family: 'Ubuntu Mono', display: 'Ubuntu Mono', category: 'monospace', variants: ['400', '700'], subsets: ['latin', 'latin-ext'] },
  { family: 'Courier New', display: 'Courier New', category: 'monospace', variants: ['400', '700'], subsets: ['latin'] },

  // System fonts (commonly available)
  { family: 'Arial', display: 'Arial', category: 'sans-serif', variants: ['400', '700'], subsets: ['latin'] },
  { family: 'Helvetica', display: 'Helvetica', category: 'sans-serif', variants: ['400', '700'], subsets: ['latin'] },
  { family: 'Verdana', display: 'Verdana', category: 'sans-serif', variants: ['400', '700'], subsets: ['latin'] },
];

export const FONT_CATEGORIES = [
  { value: 'all', label: 'All Fonts' },
  { value: 'sans-serif', label: 'Sans Serif' },
  { value: 'serif', label: 'Serif' },
  { value: 'display', label: 'Display' },
  { value: 'handwriting', label: 'Handwriting' },
  { value: 'monospace', label: 'Monospace' },
] as const;

export type FontCategory = typeof FONT_CATEGORIES[number]['value'];