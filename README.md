# Claude Spritez

![Claude Spritez](./public/app/og.jpg)

50 interactive pixel-art Claude mascots for React and Next.js. They idle on your page, walk to where you click, and react when you hover over or click them.

## How to use

```bash
npm install claudesprites
```

```tsx
import { ClaudeMascot1 } from "claudesprites";
import "claudesprites/styles.css";

export default function Page() {
  return <ClaudeMascot1 />;
}
```

Use any mascot from `ClaudeMascot1` to `ClaudeMascot50`. You can set its position and size:

```tsx
<ClaudeMascot5 initialX={200} initialY={300} size={1.5} />
```

## Links

- [Website: see all the mascots](https://claudespritez.fun)
- [npm package](https://www.npmjs.com/package/claudesprites)
- [Chrome extension](./extension)

Unofficial project, not affiliated with Anthropic. MIT License.
