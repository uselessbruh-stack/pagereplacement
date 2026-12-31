# Page Replacement Visualizer

An interactive visualization tool for Operating System page replacement algorithms. Understand how virtual memory management works by visualizing different page replacement strategies in real-time.

![Page Replacement Visualizer preview](./preview.png)

## Overview

Page Replacement Visualizer is an educational web application that demonstrates various page replacement algorithms used in operating systems for virtual memory management. It provides interactive simulations showing how different algorithms handle page faults and memory allocation decisions.

## Features

- **Multiple Page Replacement Algorithms**:
  - FIFO (First In First Out)
  - LRU (Least Recently Used)
  - LFU (Least Frequently Used)
  - Optimal (Belady's Algorithm)
  - Clock Algorithm
  - Second Chance Algorithm

- **Interactive Visualization**: Real-time visualization of page frames and memory
- **Step-by-Step Simulation**: Execute algorithms step-by-step with detailed explanations
- **Performance Metrics**: Compare page fault rates and efficiency
- **Customizable Parameters**: Set page frame count, page sequence, and algorithm
- **Algorithm Comparison**: Side-by-side comparison of different algorithms
- **Visual Feedback**: Clear indication of page hits, misses, and replacements

## Tech Stack

- **Frontend Framework**: React 18.3
- **Build Tool**: Vite 6.0
- **Styling**: Tailwind CSS 3.4
- **Animation**: Framer Motion 11.18
- **Language**: JavaScript (JSX)
- **CSS Processing**: PostCSS, Autoprefixer

## Installation

### Prerequisites
- Node.js 16+ and npm

### Setup

1. Clone the repository:
```bash
git clone git@github.com:uselsssbruh-stack/pagereplacement.git
cd pagereplacement
```

2. Install dependencies:
```bash
npm install
```

## Usage

### Development Mode

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173`

### Production Build

```bash
npm run build
```

### Preview Build

```bash
npm run preview
```

## Project Structure

```
pagereplacement/
├── src/
│   ├── components/        # React components
│   ├── algorithms/        # Page replacement algorithm implementations
│   ├── App.jsx           # Main application component
│   ├── main.jsx          # Application entry point
│   └── index.css         # Global styles
├── index.html            # HTML entry point
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── postcss.config.js     # PostCSS configuration
├── package.json          # Project metadata
└── README.md
```

## Page Replacement Algorithms Explained

### FIFO (First In First Out)
- Replaces the oldest page in memory
- Simple but not very efficient
- Can cause Belady's Anomaly
- Page fault rate may increase with more frames

### LRU (Least Recently Used)
- Replaces the page used least recently
- Good approximation of optimal algorithm
- Requires tracking access times
- Better performance than FIFO

### LFU (Least Frequently Used)
- Replaces the page with lowest access frequency
- Considers usage patterns
- Requires maintaining frequency counters
- More complex than LRU

### Optimal (Belady's Algorithm)
- Replaces the page not used for longest time in future
- Lowest page fault rate (theoretical best)
- Cannot be implemented in real systems
- Used as benchmark for comparison

### Clock Algorithm
- Uses circular buffer and clock hand pointer
- Efficient with minimal overhead
- Each page has reference bit
- Hand moves to find victim page

### Second Chance Algorithm
- Similar to FIFO with second chance
- Checks reference bit before eviction
- If referenced, give second chance
- Practical and efficient

## Interactive Features

### Configure Simulation
- Set number of page frames
- Define page reference sequence
- Choose replacement algorithm
- Set animation speed

### Run Simulation
- Auto-play simulation
- Step through one page at a time
- Pause and resume
- Reset to start

### Analyze Results
- View page hit/miss ratio
- See page fault count
- Compare with other algorithms
- Export metrics

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

- Optimized React rendering with hooks
- Efficient algorithm implementations
- Smooth 60 FPS animations
- Low memory footprint

## Use Cases

- **Operating Systems Courses**: Teach virtual memory concepts
- **Educational Tool**: Understand page replacement
- **Algorithm Comparison**: Compare performance of different algorithms
- **Interview Preparation**: Practice OS concepts
- **Research**: Benchmark algorithm efficiency

## Dependencies

```
react              # UI framework
react-dom          # React DOM rendering
framer-motion      # Animation library
tailwindcss        # Utility-first CSS
autoprefixer       # CSS vendor prefixes
postcss            # CSS transformations
```

## Customization

### Add New Algorithm

Create a new algorithm in `src/algorithms/`:

```javascript
export function myAlgorithm(pageSequence, frameCount) {
  // Implementation
  return {
    faults: number,
    hits: number,
    trace: Array
  };
}
```

### Adjust Animation Speed

Edit component props or state to control frame duration.

### Modify Styling

Edit Tailwind CSS configuration or component styles.

## Learning Objectives

- Understand virtual memory management
- Learn page replacement algorithms
- Compare algorithm efficiency
- Analyze page fault patterns
- Grasp operating system scheduling concepts

## Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Future Enhancements

- Working Set Algorithm
- WSCLOK Algorithm
- Page Replacement with Write Protection
- Demand Paging Visualization
- Thrashing Detection
- Real-time Metrics Dashboard
- Custom Algorithm Support
- Performance Profiling Tools

## References

- Abraham Silberschatz, Peter B. Galvin, Greg Gagne - "Operating System Concepts"
- Virtual Memory Management
- Page Replacement Algorithm research
- Operating System Design Principles

## Support

For issues and questions, please open an issue on the GitHub repository.
