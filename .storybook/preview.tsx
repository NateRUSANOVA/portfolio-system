import type { Preview } from "@storybook/nextjs-vite";
import { themes } from "storybook/theming";

import { fontVariableClasses } from "../src/app/fonts";
import "../src/app/globals.css";

// Storybook не бачить layout сайту, тому класи шрифтів ставимо на <html> тут.
document.documentElement.classList.add(...fontVariableClasses);

const preview: Preview = {
  decorators: [
    (Story) => (
      <div className="bg-canvas p-6 font-sans text-body text-ink">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    controls: { expanded: false },
    docs: { theme: themes.dark },
    options: { storySort: { order: ["Foundations", ["Tokens"], "Components"] } },
  },
};

export default preview;
