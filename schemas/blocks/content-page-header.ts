import { defineField, defineType } from "sanity";

export default defineType({
  name: "contentHeader",
  title: "Page Header",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Header Title",
      type: "string",
    }),
    defineField({
      name: "featuredImage",
      title: "Featured Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "layout",
      title: "Layout",
      type: "string",
      options: {
        list: [
          { title: "Image Right (default)", value: "imageRight" },
          { title: "Image Left", value: "imageLeft" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "imageRight",
    }),
    defineField({
      name: "showFeaturedImage",
      title: "Show Featured Image",
      type: "boolean",
      initialValue: true,
    }),
  ],
});

