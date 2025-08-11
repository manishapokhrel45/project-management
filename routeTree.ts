import {
  createRootRoute,
  createRoute,
  Outlet,
  redirect,
} from '@tanstack/react-router';
import About from './src/components/About';
import Contact from './src/components/Contact';
import Login from './src/auth/login/Login';
import Signup from './src/auth/signup/Signup';

const rootRoute = createRootRoute({
  component: Outlet,
});

const homeRedirectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => {
    throw redirect({
      to: '/auth/login',
    });
  },
});

const signupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/auth/signup',
  component: Signup,
});
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/auth/login',
  component: Login,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  component: Outlet,
  path: '/about',
});

const aboutIndexRoute = createRoute({
  getParentRoute: () => aboutRoute,
  component: About,
  path: '/',
});

const contactRoute = createRoute({
  getParentRoute: () => aboutRoute,
  component: Contact,
  path: '/contact',
});

export const routeTree = rootRoute.addChildren([
  homeRedirectRoute,
  indexRoute,
  signupRoute,
  aboutRoute.addChildren([aboutIndexRoute, contactRoute]),
]);
