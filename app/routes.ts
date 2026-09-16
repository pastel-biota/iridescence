import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  route("/login", "routes/login/page.tsx"),
  index("routes/home.tsx"),
  route("/photos", "routes/photos/page.tsx", [
    route(":id", "routes/_overlays/image-detail/page.tsx", {
      id: "image-detail-for-global",
    }),
  ]),
  route("/t/:group", "routes/t/group/page.tsx"),
  route("/t/:group/:tag", "routes/t/group/tag/page.tsx", [
    route(":id", "routes/_overlays/image-detail/page.tsx", {
      id: "image-detail-for-tag",
    }),
  ]),
  route("/api/photos", "routes/api/photos.ts"),
] satisfies RouteConfig;
