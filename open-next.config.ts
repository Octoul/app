import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// No incremental cache yet: role views are dynamic and the verifier runs in the browser.
export default defineCloudflareConfig();
