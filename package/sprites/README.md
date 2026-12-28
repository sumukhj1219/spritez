# Claude Spritez

![Claude Spritez](https://claudespritez.fun/app/og.jpg)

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
- [GitHub](https://github.com/sumukhj1219/spritez)
- [Chrome extension](https://github.com/sumukhj1219/spritez/tree/main/extension)

Unofficial project, not affiliated with Anthropic. MIT License.
