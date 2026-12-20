// Every page is built to HTML at release time and adopted by the browser.
import { defineRoute } from "@opentf/afw";

export default defineRoute({ render: "static" });
