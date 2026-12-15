import { Core, whenComponentTreeReady } from "@koppajs/koppajs-core";
import {
  KOPPAJS_ROUTE_CHANGE_EVENT,
  KoppajsRouter,
  type RouteDefinition,
} from "@koppajs/koppajs-router";

import appView from "./app-view.kpa";
import counterComponent from "./counter-component.kpa";
import homePage from "./home-page.kpa";
import notFoundPage from "./not-found-page.kpa";
import routerPage from "./router-page.kpa";

const ROUTE_LINK_SELECTOR = "a[data-route]";

const routes = [
  {
    path: "/",
    title: "Home | KoppaJS Router Starter",
    description: "Home page for the KoppaJS router starter.",
    componentTag: "home-page",
  },
  {
    path: "/router",
    title: "Router | KoppaJS Router Starter",
    description: "Routing example for the KoppaJS router starter.",
    componentTag: "router-page",
  },
  {
    path: "*",
    title: "Page not found | KoppaJS Router Starter",
    description: "The requested page could not be found.",
    componentTag: "not-found-page",
  },
] satisfies readonly RouteDefinition[];

let routerStarted = false;

Core.take(appView, "app-view");
Core.take(counterComponent, "counter-component");
Core.take(homePage, "home-page");
Core.take(routerPage, "router-page");
Core.take(notFoundPage, "not-found-page");
Core();

bootRouter();

function bootRouter() {
  if (routerStarted) {
    return;
  }

  const outlet = document.querySelector<HTMLElement>("#app-outlet");

  if (!outlet) {
    window.requestAnimationFrame(bootRouter);
    return;
  }

  routerStarted = true;

  const router = new KoppajsRouter({
    routes,
    outlet,
    root: document,
    presentation: {
      waitUntilReady: whenComponentTreeReady,
    },
  });

  const syncRouteLinks = () => {
    document
      .querySelectorAll<HTMLAnchorElement>(ROUTE_LINK_SELECTOR)
      .forEach((link) => {
        const routeTarget = link.getAttribute("data-route");

        if (!routeTarget) {
          return;
        }

        link.setAttribute("href", router.hrefFor(routeTarget));
      });
  };

  window.addEventListener(KOPPAJS_ROUTE_CHANGE_EVENT, syncRouteLinks);

  router.init();
  syncRouteLinks();
}
