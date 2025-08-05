import { createRootRoute, createRoute, Outlet } from "@tanstack/react-router";
import About from "./src/components/About";
import Contact from "./src/components/Contact";

const rootRoute = createRootRoute({
  component: Outlet,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  component: Outlet, // Changed: Remove About component, use Outlet
  path: "/about",
});

// Index route for /about (when visiting /about exactly)
const aboutIndexRoute = createRoute({
  getParentRoute: () => aboutRoute,
  component: About, // Added: Move About component here
  path: "/",
});

// Contact route nested under about (/about/contact)
const contactRoute = createRoute({
  getParentRoute: () => aboutRoute,
  component: Contact,
  path: "/contact",
});

export const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutRoute.addChildren([
    aboutIndexRoute, // Handles /about
    contactRoute, // Handles /about/contact
  ]),
]);
