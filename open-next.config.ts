import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Local test uses the adapter defaults, with no account-backed cache bindings.
export default defineCloudflareConfig({});
