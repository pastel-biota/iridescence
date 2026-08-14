import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.ts"),
  route("/login", "routes/login/page.tsx"),
  route("/photos", "routes/photos/page.tsx", [
    route(":id", "routes/photos/image/page.tsx"),
    route("upload", "routes/photos/upload/page.tsx"),
  ]),
  route("/api/photos", "routes/api/photos.ts"),
] satisfies RouteConfig;
