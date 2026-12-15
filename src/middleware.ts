import { createMiddleware } from "@solidjs/start/middleware";
import { appendAgentLinkHeaders, handleAgentRequest } from "~/agent-ready";

export default createMiddleware({
  onRequest: (event) => {
    const response = handleAgentRequest(event.request);
    if (response) return response;
    if (new URL(event.request.url).pathname === "/") {
      appendAgentLinkHeaders(event.response.headers);
    }
  },
});
