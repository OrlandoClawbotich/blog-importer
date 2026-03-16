import { defineType, defineField } from "sanity";

export default defineType({
  name: "childPages",
  title: "Child Pages",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Section Title",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),
  ],
});

