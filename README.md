# Image Text Composer

A powerful, browser-based image editor that allows you to upload images and add customizable text overlays. Built with Next.js and Fabric.js for smooth canvas manipulation and real-time editing.

## Features

- **Image Upload**: Drag & drop PNG images as backgrounds
- **Text Editing**: Add, edit, and style text overlays with comprehensive typography controls
- **Layer Management**: Control object layering with bring forward/back and alignment tools
- **Keyboard Navigation**: Precise positioning with arrow keys and snap-to-center shortcuts
- **History Management**: Undo/redo functionality with persistent state
- **Export**: Download your compositions as high-resolution PNG files

## Setup and Installation

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Getting Started

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd image-text-composer
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm run start

# Lint code
npm run lint
```

## Architecture

### Tech Stack

- **Frontend Framework**: Next.js 15.4.6 with App Router
- **UI Library**: React 19 with TypeScript
- **Canvas Engine**: Fabric.js v6 for graphics manipulation and object management
- **State Management**: Zustand with localStorage persistence
- **Styling**: Tailwind CSS v4 for responsive design
- **File Handling**: React Dropzone for drag-and-drop image uploads
- **Typography**: Dynamic Google Fonts loading with WebFontLoader

### Project Structure

```
├── app/                 # Next.js app router pages
├── components/          # React components
│   ├── CanvasEditor/    # Main canvas component
│   ├── ImageUploader/   # File upload interface
│   ├── Navbar/          # Top navigation
│   └── Toolbar/         # Text editing controls
├── stores/              # Zustand state management
├── hooks/               # Custom React hooks
├── constants/           # App constants
└── data/                # Static data (Google Fonts)
```

### State Management

The app uses Zustand for centralized state management with these key features:

- **Canvas State**: Active objects, background images, and layer management
- **Text Properties**: Font family, size, color, alignment, and styling
- **History**: Undo/redo functionality with JSON serialization
- **Persistence**: Automatic localStorage sync (excludes history and active objects)

## Technology Choices & Trade-offs

### Fabric.js over Native Canvas

- **Pros**: Object-oriented canvas manipulation, built-in event handling, text editing capabilities
- **Cons**: Larger bundle size, learning curve
- **Why**: Provides rich interaction capabilities that would require significant custom development with native HTML5 Canvas

### Zustand over Redux

- **Pros**: Minimal boilerplate, TypeScript-first, smaller bundle size
- **Cons**: Less ecosystem tooling compared to Redux
- **Why**: Simpler state management needs don't justify Redux complexity

### localStorage Persistence

- **Pros**: No backend required, instant saves, works offline
- **Cons**: 5MB storage limit, client-side only, data loss on storage clear
- **Why**: Appropriate for a client-side tool with moderate data storage needs

### PNG-Only Support

- **Pros**: Simplified image handling, transparency support, predictable format
- **Cons**: Limited format flexibility, larger file sizes than JPEG
- **Why**: Transparency support is crucial for overlays, and format complexity isn't worth the trade-off

### Next.js App Router

- **Pros**: Modern React patterns, built-in optimizations, great developer experience
- **Cons**: Learning curve for those familiar with Pages Router
- **Why**: Future-proof architecture with better performance characteristics

## Usage

### Basic Workflow

1. **Upload an Image**: Drag and drop a PNG file or click to browse
2. **Add Text**: Click "Add Text" in the toolbar to create a text object
3. **Edit Text**: Double-click any text to edit content
4. **Style Text**: Use toolbar controls to adjust font, size, color, and alignment
5. **Position Objects**: Select and drag, or use keyboard shortcuts for precision
6. **Export**: Click the export button to download your composition

### Keyboard Shortcuts

- **Arrow Keys**: Nudge selected object by 1px
- **Shift + Arrow Keys**: Nudge selected object by 10px
- **Ctrl/Cmd + Shift + H**: Snap to horizontal center
- **Ctrl/Cmd + Shift + V**: Snap to vertical center
- **Ctrl/Cmd + Shift + C**: Snap to both centers

### Layer Management

- Use toolbar buttons to bring objects forward/backward or to front/back
- Objects can be aligned to canvas edges or center
- Background images are always kept at the bottom layer

## Known Limitations

### Storage Limitations

- **5MB localStorage limit**: Browser storage quotas may cause data loss with large images or extensive history
- **Browser-dependent**: Storage behavior varies between browsers and incognito modes

### Format Support

- **PNG only**: Currently limited to PNG image uploads for simplicity
- **No vector support**: SVG or other vector formats are not supported

### Performance Constraints

- **Canvas memory**: Large images or many objects may impact performance
- **Client-side only**: No server-side image processing or cloud storage
- **History size**: Limited to 20 undo states to prevent memory issues

### Browser Compatibility

- **Modern browsers only**: Requires recent Chrome, Firefox, Safari, or Edge
- **No mobile optimization**: Touch interactions are not optimized for mobile devices

## Export Functionality

The app exports compositions at original image resolution:

- **Format**: PNG with full alpha channel support
- **Quality**: Lossless export maintaining original image quality
- **Scaling**: Text and objects are scaled proportionally to original dimensions
- **Filename**: Auto-generated with timestamp (`canvas-export-{timestamp}.png`)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).
