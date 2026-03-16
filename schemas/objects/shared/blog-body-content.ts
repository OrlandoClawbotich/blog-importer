import { defineType } from "sanity";

export const blogBodyContent = defineType({
  name: "blogBodyContent",
  title: "Rich Body Content",
  type: "array",
  of: [
    {
      type: "block",
    },
  ],
});

