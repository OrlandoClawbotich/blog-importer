import { defineArrayMember, defineType } from "sanity";

export const blogBodyContent = defineType({
  name: "blogBodyContent",
  title: "Rich Body Content",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
    }),
    defineArrayMember({
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternative text",
          description:
            "Important for accessibility and SEO. Describe what’s in the image.",
          validation: (rule) => rule.required(),
        },
        {
          name: "caption",
          type: "string",
          title: "Caption",
        },
      ],
    }),
  ],
});

