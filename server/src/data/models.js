import { AVAILABLE_COLORS } from './constant.js';

export let models = {
  'gpt-4o': {
    name: 'GPT-4o', color: AVAILABLE_COLORS[0], enabled: true,
    costPerToken: 0.00003, baseTokens: 2000, vendor: 'OpenAI',
    version: '4.0', lastUpdated: '2025-10-15'
  },
  'gpt-4o-mini': {
    name: 'GPT-4o mini', color: AVAILABLE_COLORS[1], enabled: true,
    costPerToken: 0.000015, baseTokens: 1500, vendor: 'OpenAI',
    version: '4.0-mini', lastUpdated: '2025-10-10'
  },
  'llama-4': {
    name: 'LLaMA 4', color: AVAILABLE_COLORS[2], enabled: true,
    costPerToken: 0.00008, baseTokens: 1800, vendor: 'Meta',
    version: '4.0', lastUpdated: '2025-09-20'
  },
  'claude-3.7': {
    name: 'Claude 3.7 Sonnet', color: AVAILABLE_COLORS[3], enabled: true,
    costPerToken: 0.00003, baseTokens: 2000, vendor: 'Anthropic',
    version: '3.7', lastUpdated: '2025-10-01'
  }
};
