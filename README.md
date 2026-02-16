# 🗺️ React Maldives Map

[![npm version](https://badge.fury.io/js/react-maldives-map.svg)](https://www.npmjs.com/package/react-maldives-map)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Made by YEIN](https://img.shields.io/badge/Made%20by-YEIN-green)](https://yein.cn)

An interactive, customizable React component for displaying Maldives atolls with resort information.

![Demo](demo.png)

## ✨ Features

- 🗺️ **21 Atolls** - Complete Maldives atoll coverage
- 🏨 **Resort Counts** - Display resort numbers per atoll
- 🌐 **Multilingual** - English and Chinese support
- 🎨 **Customizable** - Easy styling with CSS
- 📱 **Responsive** - Works on all devices
- ♿ **Accessible** - ARIA labels included
- 🦄 **UNESCO Badge** - Highlights Baa Atoll biosphere

## 📦 Installation

```bash
npm install react-maldives-map
# or
yarn add react-maldives-map
```

## 🚀 Quick Start

```jsx
import { MaldivesMap } from 'react-maldives-map';
import 'react-maldives-map/dist/style.css';

function App() {
  const handleAtollClick = (atoll) => {
    console.log('Selected:', atoll.name, atoll.resorts, 'resorts');
  };

  return (
    <MaldivesMap 
      onAtollClick={handleAtollClick}
      language="en"
      showResortCount={true}
    />
  );
}
```

## 📋 Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onAtollClick` | function | - | Callback when atoll is clicked |
| `selectedAtoll` | string | - | ID of selected atoll |
| `language` | 'en' \| 'zh' | 'en' | Display language |
| `showResortCount` | boolean | true | Show resort counts |

## 🎨 Customization

```css
/* Override default styles */
.maldives-map-container {
  /* Your styles */
}

.atoll-card {
  /* Custom atoll card styles */
}
```

## 📊 Data

The component includes data for all 21 Maldives atolls:
- Atoll codes and names
- Resort counts
- UNESCO biosphere designation

## 🤝 Contributing

Contributions welcome! Please read our contributing guidelines.

## 📄 License

MIT License - Free for personal and commercial use.

## 🔗 Links

- [YEIN Maldives](https://yein.cn) - Maldives travel planning
- [NPM Package](https://www.npmjs.com/package/react-maldives-map)
- [GitHub](https://github.com/chenxinzhou-star/react-maldives-map)

---

Made with ❤️ by [YEIN](https://yein.cn)
