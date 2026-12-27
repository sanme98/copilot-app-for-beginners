import { describe, expect, it } from "vitest";
import { filterBooks, type BookFiltersState } from "../App";
import { books } from "../data/books";

const defaultFilters: BookFiltersState = {
  searchTerm: "",
  selectedGenre: "all",
  readingStatus: "all"
};

describe("filterBooks", () => {
  it("returns the same title and author matches for uppercase and lowercase searches", () => {
    const lowercaseTitleResults = filterBooks(books, {
      ...defaultFilters,
      searchTerm: "hobbit"
    });
    const uppercaseTitleResults = filterBooks(books, {
      ...defaultFilters,
      searchTerm: "HOBBIT"
    });
    const lowercaseAuthorResults = filterBooks(books, {
      ...defaultFilters,
      searchTerm: "tolkien"
    });
    const uppercaseAuthorResults = filterBooks(books, {
      ...defaultFilters,
      searchTerm: "TOLKIEN"
    });

    expect(uppercaseTitleResults).toEqual(lowercaseTitleResults);
    expect(uppercaseTitleResults.map((book) => book.title)).toEqual(["The Hobbit"]);
    expect(uppercaseAuthorResults).toEqual(lowercaseAuthorResults);
    expect(uppercaseAuthorResults.map((book) => book.title)).toEqual(["The Hobbit"]);
  });

  it("filters by genre and reading status together", () => {
    const results = filterBooks(books, {
      ...defaultFilters,
      selectedGenre: "Fantasy",
      readingStatus: "unread"
    });

    expect(results.map((book) => book.title)).toEqual(["The Night Circus"]);
  });
});
