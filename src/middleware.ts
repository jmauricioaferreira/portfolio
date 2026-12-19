import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Every page except the old version (which has its own /versao-antiga/[locale]
  // routes), API routes, Next.js internals and static files.
  matcher: ["/((?!api|_next|_vercel|versao-antiga|.*\\..*).*)"],
};
