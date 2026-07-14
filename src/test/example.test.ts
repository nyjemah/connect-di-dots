import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { createElement, type ComponentType } from "react";
import Home from "../pages/Home";
import Packages from "../pages/Packages";

const renderPage = (page: ComponentType) =>
  render(createElement(MemoryRouter, null, createElement(page)));

describe("Home", () => {
  it("renders the agency name and tagline", () => {
    renderPage(Home);
    expect(screen.getByRole("heading", { level: 1, name: /connect di dots/i })).toBeInTheDocument();
    expect(screen.getByText(/we sell business growth/i)).toBeInTheDocument();
  });
});

describe("Packages", () => {
  it("renders all three packages", () => {
    renderPage(Packages);
    for (const name of ["Starter", "Growth", "Premium"]) {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument();
    }
  });
});
