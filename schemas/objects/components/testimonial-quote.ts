import { defineType, defineField } from "sanity";

export default defineType({
  name: "testimonialQuote",
  title: "Testimonial Quote",
  type: "object",
  fields: [
    defineField({
      name: "name",
      title: "Reviewer Name",
      type: "string",
    }),
    defineField({
      name: "type",
      title: "Reviewer Type/Role",
      type: "string",
    }),
    defineField({
      name: "text",
      title: "Quote Text",
      type: "text",
    }),
    defineField({
      name: "rating",
      title: "Star Rating",
      type: "number",
    }),
  ],
});

