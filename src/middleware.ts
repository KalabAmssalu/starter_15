import { stackMiddlewares } from "./middlewares/stackMiddleware";
import { withAuthentication } from "./middlewares/withAuthentication";
import { withErrorHandler } from "./middlewares/withErrorHandler";
import { withIntl } from "./middlewares/withIntl";
import { withLogging } from "./middlewares/withLogging";

const middleware = [
	withIntl,
	withAuthentication,
	withLogging,
	withErrorHandler,
];

export default stackMiddlewares(middleware);

export const config = {
	matcher: [
		"/",
		"/(am|en)/:path*",
		"/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|docs/.*).*)",
	],
};
