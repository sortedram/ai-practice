import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';


const getWeather = {
  name: 'get_weather',
  config: {
    description: 'Returns the temperature for a given city.',
    inputSchema: { city: z.string() },
  },
  handler: async ({ city }: { city: string }) => ({
    content: [{ type: 'text' as const, text: `${city}: 25°C` }],
  }),
};



const server = new McpServer({ name: 'weather-server', version: '1.0.0' });

server.registerTool(getWeather.name, getWeather.config, getWeather.handler);

// 3. Start the server over stdio
server.connect(new StdioServerTransport());
