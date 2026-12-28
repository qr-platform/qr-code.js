<p align="center">
  <a href="https://qr-platform.github.io/qr-code.js/docs/examples.html">
    <img src="https://raw.githubusercontent.com/qr-platform/qr-code.js/main/docs/modern-qr-studio.gif" alt="Modern QR Studio, an app made with QRCode.js, trying out frames, shapes and logos on a QR code" width="100%">
  </a>
</p>

<h1 align="center">QRCode.js</h1>

<p align="center">
  <strong>Beautiful QR codes that scan, for the browser and Node.js.</strong><br>
  Shapes, colors, gradients, logos and frames with text,<br>
  drawn as a sharp SVG from one small set of options.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@qr-platform/qr-code.js"><img src="https://img.shields.io/npm/v/%40qr-platform%2Fqr-code.js?color=2563eb&label=npm" alt="Version on npm"></a>
  <a href="https://github.com/qr-platform/qr-code.js/blob/main/LICENSE.md"><img src="https://img.shields.io/badge/license-MIT-16a34a" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/types-TypeScript-3178c6" alt="TypeScript types included">
</p>

<p align="center">
  <a href="#install"><strong>Install</strong></a>
  &nbsp;·&nbsp;
  <a href="https://qr-platform.github.io/qr-code.js/docs/documentation.html">Documentation</a>
  &nbsp;·&nbsp;
  <a href="https://qr-platform.github.io/qr-code.js/docs/examples.html">Examples</a>
  &nbsp;·&nbsp;
  <a href="https://qr-platform.github.io/qr-code.js/docs/api-reference-guide.html">API reference</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/qr-platform/qr-code.js/releases">Release notes</a>
</p>

<p align="center">
  <sub>Free for commercial use &nbsp;·&nbsp; SVG, PNG, JPEG and WebP &nbsp;·&nbsp; Built-in scan check &nbsp;·&nbsp; Works on the server too</sub>
</p>

<p align="center">
  <sub>Shown above: Modern QR Studio, made with QRCode.js.</sub>
</p>

---

## What you can make

<table>
  <tr>
    <td align="center"><img src="https://raw.githubusercontent.com/qr-platform/qr-code.js/main/docs/images/gradient.svg" width="180" alt="QR code with a purple to pink gradient"></td>
    <td align="center"><img src="https://raw.githubusercontent.com/qr-platform/qr-code.js/main/docs/images/frame.svg" width="180" alt="QR code in a blue frame that says Scan me"></td>
    <td align="center"><img src="https://raw.githubusercontent.com/qr-platform/qr-code.js/main/docs/images/logo.svg" width="180" alt="QR code with a heart in the middle"></td>
    <td align="center"><img src="https://raw.githubusercontent.com/qr-platform/qr-code.js/main/docs/images/circle.svg" width="180" alt="Round QR code with text along its green frame"></td>
  </tr>
  <tr>
    <td align="center">Gradients</td>
    <td align="center">Frames with text</td>
    <td align="center">Logos</td>
    <td align="center">Round codes</td>
  </tr>
</table>

All four are made with this library, and all four scan.

## Install

```bash
npm install @qr-platform/qr-code.js
```

It also works with `yarn add` and `pnpm add`. For Node.js, see [On the server](#on-the-server).

## Your first QR code

```js
import { QRCodeJs } from '@qr-platform/qr-code.js'

const qrCode = new QRCodeJs({ data: 'https://example.com' })

qrCode.append(document.getElementById('qr-container'))
```

Now give it some style:

```js
const qrCode = new QRCodeJs({
  data: 'https://example.com',
  dotsOptions: {
    type: 'extra-rounded',
    gradient: {
      type: 'linear',
      rotation: 0.8,
      colorStops: [
        { offset: 0, color: '#6d28d9' },
        { offset: 1, color: '#db2777' }
      ]
    }
  },
  cornersSquareOptions: { type: 'rounded', color: '#6d28d9' },
  cornersDotOptions: { type: 'dot', color: '#db2777' }
})
```

## Features

- **Shapes** · 14 kinds of dots, 6 outer and 7 inner corner styles, square or round codes.
- **Colors and gradients** · solid, linear or radial, for the dots, corners and background.
- **Logos** · in the middle, on top or as the background, from a web address, a file or a data URL.
- **Frames** · any thickness and roundness, extra lines inside and outside, and text or images on each side.
- **Templates and styles** · ready-made designs, or your own defaults for every code you make.
- **Downloads** · SVG, PNG, JPEG and WebP in the browser.
- **Scan check** · let the library read the finished code before you print it.
- **TypeScript** · types for every option.

## Common tasks

### Add a frame with text

```js
new QRCodeJs({
  data: 'https://example.com',
  borderOptions: {
    hasBorder: true,
    thickness: 60,
    noBorderThickness: 16,
    radius: '12%',
    color: '#1e3a8a',
    decorations: {
      top: { disabled: true },
      left: { disabled: true },
      right: { disabled: true },
      bottom: {
        enableText: true,
        value: 'SCAN ME',
        style: { fontColor: '#ffffff', fontSize: 30, fontWeight: 'bold' }
      }
    }
  }
})
```

### Add a logo

```js
new QRCodeJs({
  data: 'https://example.com',
  image: 'https://example.com/logo.png',
  imageOptions: { imageSize: 0.35 },
  qrOptions: { errorCorrectionLevel: 'H' }
})
```

`errorCorrectionLevel: 'H'` keeps the code easy to scan with a logo on it.

### Download it

```js
await qrCode.download({ name: 'my-qr-code', extension: 'png' })
```

### Check that it scans

```js
const result = await qrCode.validateScanning()

console.log(result.isValid, result.data)
```

### Change it later

```js
await qrCode.update({ data: 'https://example.com/new' })
```

## Main options

| Option | What it does | Example |
| --- | --- | --- |
| `data` | The content. The only option you need | `'https://example.com'` |
| `shape` | `square` or `circle` | `'circle'` |
| `margin` | Empty space around the code | `10` |
| `isResponsive` | Fills the space it is placed in | `true` |
| `width`, `height` | Fixed size, when it is not responsive | `300` |
| `dotsOptions` | Shape, color or gradient of the dots | `{ type: 'rounded', color: '#1e3a8a' }` |
| `cornersSquareOptions` | The outer part of the three corners | `{ type: 'rounded' }` |
| `cornersDotOptions` | The inner part of the three corners | `{ type: 'dot' }` |
| `backgroundOptions` | Color, gradient and roundness | `{ color: '#ffffff', round: 0.2 }` |
| `image`, `imageOptions` | Logo, its size and position | `{ imageSize: 0.35 }` |
| `borderOptions` | Frame, its text and extra lines | `{ hasBorder: true, thickness: 60 }` |
| `qrOptions` | How much damage the code can take: `L`, `M`, `Q` or `H` | `{ errorCorrectionLevel: 'H' }` |

The [API reference](https://qr-platform.github.io/qr-code.js/docs/api-reference-guide.html) has all of them.

## On the server

Import from `/node` and use `serialize()` to get the SVG:

```js
import { writeFileSync } from 'node:fs'
import { QRCodeJs } from '@qr-platform/qr-code.js/node'

const qrCode = new QRCodeJs({ data: 'https://example.com' })

writeFileSync('qr-code.svg', await qrCode.serialize())
```

Node.js needs a few more packages:

```bash
npm install @xmldom/xmldom @undecaf/zbar-wasm image-size jose jimp image-js @resvg/resvg-js file-type ts-custom-error
```

`append()` and `download()` need a browser.

## Documentation

- **[Documentation](https://qr-platform.github.io/qr-code.js/docs/documentation.html)** · all features and ideas in one place
- **[Usage guide](https://qr-platform.github.io/qr-code.js/docs/usage-guide.html)** · common tasks, step by step
- **[Examples](https://qr-platform.github.io/qr-code.js/docs/examples.html)** and **[advanced examples](https://qr-platform.github.io/qr-code.js/docs/advanced-examples.html)** · code to copy
- **[API reference](https://qr-platform.github.io/qr-code.js/docs/api-reference-guide.html)** · every class, method and type

Found a problem or missing something? [Open an issue](https://github.com/qr-platform/qr-code.js/issues).

## License and credits

QRCode.js is free and open source under the [MIT license](https://github.com/qr-platform/qr-code.js/blob/main/LICENSE.md), also for commercial projects.

It is based on [qr-code-styling](https://github.com/kozakdenys/qr-code-styling) by Denys Kozak, its [Liquid-JS version](https://github.com/Liquid-JS/qr-code-styling), and [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) by Kazuhiko Arase. The scan check uses [ZXing](https://github.com/zxing-js/library) (Apache-2.0) and [ZBar](https://github.com/undecaf/zbar-wasm) (LGPL-2.1-or-later).

Their licenses are in [THIRD-PARTY-LICENSES.md](https://github.com/qr-platform/qr-code.js/blob/main/THIRD-PARTY-LICENSES.md). Thank you to everyone who worked on them.
