import mongoose from "mongoose";
import { applySharedToJSON } from "./Author.js";

const CURRENT_YEAR = new Date().getFullYear();
export const GENRES = [
  "fiction",
  "non-fiction",
  "science",
  "history",
  "fantasy",
  "other"
];

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "title is required"],
      trim: true,
      minlength: [1, "title must be at least 1 character"],
      maxlength: [100, "title must be at most 100 characters"]
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Author",
      required: [true, "author is required"]
    },
    year: {
      type: Number,
      required: [true, "year is required"],
      validate: {
        validator(value) {
          return Number.isInteger(value) && value >= 1000 && value <= CURRENT_YEAR;
        },
        message: `year must be an integer between 1000 and ${CURRENT_YEAR}`
      }
    },
    genre: {
      type: String,
      enum: {
        values: GENRES,
        message: `genre must be one of: ${GENRES.join(", ")}`
      },
      default: "other"
    },
    read: {
      type: Boolean,
      default: false
    },
    rating: {
      type: Number,
      default: null,
      validate: [
        {
          validator(value) {
            if (value === null || value === undefined) return true;
            return Number.isInteger(value) && value >= 1 && value <= 5;
          },
          message: "rating must be an integer from 1 to 5 or null"
        },
        {
          validator(value) {
            if (value === null || value === undefined) return true;
            return this.read === true;
          },
          message: "rating is only allowed when read is true"
        }
      ]
    },
    tags: {
      type: [String],
      default: [],
      set(values) {
        if (!Array.isArray(values)) return values;
        return values.map((tag) => String(tag).trim().toLowerCase());
      },
      validate: [
        {
          validator(values) {
            return Array.isArray(values) && values.length <= 5;
          },
          message: "tags can contain at most 5 items"
        },
        {
          validator(values) {
            if (!Array.isArray(values)) return false;
            return values.every(
              (tag) => typeof tag === "string" && tag.length >= 1 && tag.length <= 20
            );
          },
          message: "each tag must be 1 to 20 characters after trimming"
        }
      ]
    }
  },
  {
    timestamps: true,
    strict: true
  }
);

bookSchema.index(
  { author: 1, title: 1 },
  {
    unique: true,
    collation: { locale: "en", strength: 2 }
  }
);

applySharedToJSON(bookSchema);

export const Book = mongoose.model("Book", bookSchema);