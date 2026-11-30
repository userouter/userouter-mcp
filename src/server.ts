import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { UserouterClient } from "./client.js";
import type { Config } from "./config.js";
import { registerTools } from "./tools.js";
import { VERSION } from "./version.js";

export function createServer(config: Config, fetchImpl: typeof fetch = fetch): McpServer {
  const server = new McpServer(
    { name: "userouter", version: VERSION },
    {
      instructions:
        "Userouter is an OpenAI-compatible inference API. Use list_models to find a model id, then chat to run it. " +
        "list_launches shows community models from the Userouter launchpad; live ones run through chat by their launch/… id. " +
        "Requests are billed to the user's Userouter key; check get_balance before long or expensive jobs.",
    },
  );
  registerTools(server, new UserouterClient(config, fetchImpl), config.defaultModel);
  return server;
}
