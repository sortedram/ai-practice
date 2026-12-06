import { FunctionTool, LlmAgent, MCPToolset } from '@google/adk';


const weatherTools = new MCPToolset({
  type: 'StdioConnectionParams',
  serverParams: { command: 'npx', args: ['tsx', 'mcp-server.ts'] },
});

/**
 * const weatherTools = new MCPToolset({
  type: 'StreamableHTTPConnectionParams',
  url: 'https://your-server.com/mcp',
  transportOptions: {
    requestInit: {
      headers: { Authorization: `Bearer ${process.env.MCP_TOKEN}` },
    },
  },
});
 * 
 */

export const rootAgent = new LlmAgent({
  name: 'mcpagent',
  model: 'gemini-flash-latest',
  instruction:
    'You are a weather agent. Use the get_weather tool to answer questions about the weather in a city. ' +
    'Do not provide answers other than weather and temperatures.',
  tools: [weatherTools],
});
