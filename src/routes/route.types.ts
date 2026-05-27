import type { Router } from "express";

export class Routes {
  private static routes: Routes[] = [];
  public route: string;
  public router: Router;

  constructor(route: string, router: Router) {
    this.route = route;
    this.router = router;
    if (
      Routes.routes.find(
        (element) => element.route === route && element.router === router,
      )
    ) {
      return;
    } else {
      Routes.routes.push(this);
    }
  }
}
