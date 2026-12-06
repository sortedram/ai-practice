import { FunctionTool, LlmAgent, MCPToolset } from '@google/adk';


const weatherTools = new MCPToolset({
  type: 'StdioConnectionParams',
  serverParams: { command: 'npx', args: ['tsx', 'mcp-server.ts'] },
});


export const rootAgent = new LlmAgent({
  name: 'mcpagent',
  model: 'gemini-flash-latest',
  instruction:
    'You are a weather agent. Use the get_weather tool to answer questions about the weather in a city. ' +
    'Do not provide answers other than weather and temperatures.',
  tools: [weatherTools],
});
