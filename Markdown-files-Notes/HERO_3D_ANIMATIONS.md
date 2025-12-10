# Hero Section - 3D Dynamic Animations ✨

## Overview
Each word in the hero title now has its own unique 3D animation, creating a sophisticated, cinematic entrance effect.

---

## Animation Breakdown

### **Line 1: "YOUR PERSONAL"**

#### 1. **YOUR** - Flip from Behind
- Starts 500px behind the screen
- Flips 180° on Y-axis (like a coin flip)
- Scales from 30% to 110% then settles at 100%
- Comes forward with slight overshoot
- **Duration**: 1.2s
- **Delay**: 0.3s

#### 2. **PERSONAL** - Stretch and Fade In
- Starts compressed horizontally (10% width) and stretched vertically (200% height)
- Stretches wide (120% width) then compresses back
- Squashes and stretches like rubber
- Fades in gradually
- **Duration**: 1.4s
- **Delay**: 0.6s

---

### **Line 2: "CURATOR OF ELEVATED"**

#### 3. **CURATOR** - Spiral Rotate
- Starts 400px behind screen
- Rotates 180° on both X and Z axes (spiral motion)
- Scales from 20% to 115% then settles
- Complex 3D tumbling effect
- **Duration**: 1.5s
- **Delay**: 0.9s

#### 4. **OF** - Quick Pop
- Starts at 0% scale, 200px behind
- Pops forward quickly to 130% scale
- Springs back to 100%
- Fast, snappy entrance
- **Duration**: 0.8s
- **Delay**: 1.2s

#### 5. **ELEVATED** (gold word) - Slide from Depth
- Starts 600px behind, 100px to the left
- Rotated -45° on Y-axis
- Starts blurred (10px blur)
- Slides in from depth with rotation
- Clears to sharp focus
- **Duration**: 1.6s
- **Delay**: 1.4s

---

### **Line 3: "The Style Bureau"**

#### 6. **STYLE** - Fold Unfold
- Starts rotated -90° on X-axis (folded flat)
- Compressed vertically to 10%
- Unfolds like opening a book
- Slightly overshoots rotation (15°)
- Bounces back to flat
- **Duration**: 1.5s
- **Delay**: 1.7s

#### 7. **BUREAU** - Bounce from Back
- Starts 700px behind at 10% scale
- Bounces forward dramatically to 130% scale
- Bounces back slightly (-20px depth)
- Second smaller bounce forward
- Settles at final position
- Multiple bounce keyframes for realistic physics
- **Duration**: 1.4s
- **Delay**: 2.0s

---

## Technical Implementation

### 3D Space Setup
```css
.hero h1 {
    perspective: 1000px;  /* Creates 3D viewing space */
}

.hero h1 .line {
    perspective: 1000px;  /* Each line has its own 3D space */
    overflow: visible;     /* Allow elements to move outside bounds */
}

.hero h1 .word {
    transform-style: preserve-3d;  /* Maintain 3D transformations */
    transform-origin: center center;  /* Rotate from center */
}
```

### Key CSS Properties Used

1. **translateZ()** - Movement in 3D depth
   - Negative values = behind screen
   - Positive values = toward viewer

2. **rotateX()** - Horizontal axis rotation (flip up/down)
3. **rotateY()** - Vertical axis rotation (flip left/right)
4. **rotateZ()** - Depth axis rotation (spin clockwise/counterclockwise)

5. **scale()** - Size changes during animation
6. **filter: blur()** - Depth-of-field effect (ELEVATED word)

7. **scaleX() / scaleY()** - Individual axis scaling (PERSONAL stretch)

### Easing Functions

- `cubic-bezier(0.68, -0.55, 0.265, 1.55)` - Bounce effect (overshoots then settles)
- `cubic-bezier(0.34, 1.56, 0.64, 1)` - Elastic stretch effect
- `cubic-bezier(0.175, 0.885, 0.32, 1.275)` - Smooth slide with slight bounce

---

## Animation Sequence Timeline

```
0.0s  ▶ Page loads
0.3s  ▶ YOUR flips from behind
0.6s  ▶ PERSONAL stretches in
0.9s  ▶ CURATOR spirals in
1.2s  ▶ OF pops quickly
1.4s  ▶ ELEVATED slides from depth (with blur)
1.7s  ▶ STYLE unfolds
2.0s  ▶ BUREAU bounces from back
3.4s  ▶ All animations complete
```

---

## Visual Effects

### Depth Illusion
- Words start far behind the screen (-700px to -500px)
- Come forward through the screen plane
- Some overshoot into viewer space (+80px)
- Creates strong 3D presence

### Motion Variety
- **Flip**: YOUR (card flip)
- **Stretch**: PERSONAL (elastic)
- **Spiral**: CURATOR (3D tumble)
- **Pop**: OF (quick scale)
- **Slide**: ELEVATED (depth + blur)
- **Fold**: STYLE (book opening)
- **Bounce**: BUREAU (physics-based)

### Special Effects
- **Blur to focus** on ELEVATED (depth of field)
- **Scale overshoots** create bounce feel
- **Rotation overshoots** add playfulness
- **Multiple keyframes** for realistic motion

---

## Performance Considerations

✅ **Hardware Accelerated**: All transforms use GPU
✅ **No Layout Shifts**: Only transform properties (no position/width changes)
✅ **One-time Animation**: Runs once on page load (not continuous)
✅ **Smooth Curves**: Cubic-bezier easing for natural motion

---

## Browser Support

- ✅ **Chrome/Edge**: Full support
- ✅ **Firefox**: Full support
- ✅ **Safari**: Full support
- ✅ **Mobile**: Supported on modern devices

---

## Customization Tips

### To Adjust Speed
Change duration values:
```css
animation: flipFromBehind 1.2s ...  /* Make 1.8s for slower */
```

### To Change Timing
Adjust delay values:
```css
animation-delay: 0.3s;  /* Make 0.1s for faster sequence */
```

### To Increase Depth
Increase translateZ values:
```css
transform: translateZ(-500px);  /* Make -800px for deeper start */
```

### To Add More Bounce
Use more extreme easing:
```css
cubic-bezier(0.68, -0.80, 0.265, 1.80)  /* Bigger overshoot */
```

---

## Comparison: Before vs After

### Before
- All words used same animation
- Simple translateY with rotation
- Flat, 2D feel
- Predictable entrance

### After
- 7 unique animations
- Full 3D depth movements
- Some flip, some stretch, some spiral
- Blur effects for depth
- Bouncing, elastic motion
- Cinematic, sophisticated entrance
- Each word has personality

---

## Status

✅ **COMPLETE**: Hero title now has dynamic 3D animations with varied transformations for each word

**Date**: January 26, 2025
**File Modified**: [css/styles.css](../css/styles.css) (lines 242-423)
