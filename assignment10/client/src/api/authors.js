import mongoose from "mongoose";

const CURRENT_YEAR = new Date().getFullYear();

export function applySharedToJSON(schema) {
  schema.set("toJSON", {
    virtuals: true,
    versionKey: false,
    transform(_doc, ret) {
      ret.id = String(ret._id);
      delete ret._id;
      delete ret.__v;
      return ret;
    }
  });
}

const authorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "name is required"],
      trim: true,
      minlength: [1, "name must be at least 1 character"],
      maxlength: [100, "name must be at most 100 characters"]
    },
    born: {
      type: Number,
      default: null,
      validate: {
        validator(value) {
          if (value === null || value === undefined) return true;
          return Number.isInteger(value) && value >= 1000 && value <= CURRENT_YEAR;
        },
        message: `born must be an integer between 1000 and ${CURRENT_YEAR}`
      }
    }
  },
  {
    timestamps: true,
    strict: true
  }
);

authorSchema.index({ name: 1 }, { unique: true });
applySharedToJSON(authorSchema);

export const Author = mongoose.model("Author", authorSchema);