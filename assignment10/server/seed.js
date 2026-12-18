// Database seed script
import mongoose from "mongoose";
import { Author } from "./models/Author.js";
import { Book } from "./models/Book.js";

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/readinglist";

async function seed() {
  await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  await Promise.all([Author.init(), Book.init()]);

  await Promise.all([Book.deleteMany({}), Author.deleteMany({})]);

  const authors = await Author.insertMany([
    { name: "Ursula K. Le Guin", born: 1929 },
    { name: "Yuval Noah Harari", born: 1976 },
    { name: "Carl Sagan", born: 1934 },
    { name: "Octavia E. Butler", born: 1947 }
  ]);

  const [leguin, harari, sagan, butler] = authors;

  await Book.insertMany([
    {
      title: "The Left Hand of Darkness",
      author: leguin._id,
      year: 1969,
      genre: "fantasy",
      read: true,
      rating: 5,
      tags: ["classic", "sci-fi-fantasy", "worldbuilding"]
    },
    {
      title: "A Wizard of Earthsea",
      author: leguin._id,
      year: 1968,
      genre: "fantasy",
      read: true,
      rating: 4,
      tags: ["magic", "coming-of-age"]
    },
    {
      title: "Sapiens",
      author: harari._id,
      year: 2011,
      genre: "history",
      read: true,
      rating: 4,
      tags: ["anthropology", "evolution"]
    },
    {
      title: "Nexus",
      author: harari._id,
      year: 2024,
      genre: "non-fiction",
      read: false,
      rating: null,
      tags: []
    },
    {
      title: "Cosmos",
      author: sagan._id,
      year: 1980,
      genre: "science",
      read: true,
      rating: 5,
      tags: ["astronomy", "essays"]
    },
    {
      title: "The Demon-Haunted World",
      author: sagan._id,
      year: 1995,
      genre: "science",
      read: false,
      rating: null,
      tags: ["skepticism"]
    },
    {
      title: "Kindred",
      author: butler._id,
      year: 1979,
      genre: "fiction",
      read: true,
      rating: 5,
      tags: ["time-travel", "historical"]
    },
    {
      title: "Parable of the Sower",
      author: butler._id,
      year: 1993,
      genre: "fiction",
      read: false,
      rating: null,
      tags: ["dystopia"]
    }
  ]);

  console.log("Seeded 4 authors and 8 books.");
}

seed()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });