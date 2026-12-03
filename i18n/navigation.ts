import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Locale-prefixed Link/router for the whole app.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
