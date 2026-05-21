import { Outlet } from "@tanstack/react-router";

export default function StorefrontLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Outlet />
    </div>
  );
}
