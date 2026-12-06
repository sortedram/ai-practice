/*
 What is an agent ?
 1. LLM (Rest API) - Brain
 2. Tools - Actions
 3. Instruction
*/

import { FunctionTool, LlmAgent } from '@google/adk';
import { z } from 'zod';

const getWeather = new FunctionTool({
  name: 'get_weather',
  description: 'Returns the temperature for a given city.',
  parameters: z.object({ city: z.string() }),
  execute: ({ city }) => ({ city, temperature: '25°C' }),
});

export const rootAgent = new LlmAgent({
  name: 'mcpagent',
  model: 'gemini-flash-latest',
  instruction:
    'You are a weather agent. Use the get_weather tool to answer questions about the weather in a city. ' +
    'Do not provide answers other than weather and temperatures.',
  tools: [getWeather],
});
