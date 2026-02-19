export interface AIModel {
    name: string;
    provider: 'openai' | 'anthropic' | 'deepseek';
    maxTokens: number;
}

export interface AIResponse {
    content: string;
    usage: {
        promptTokens: number;
        completionTokens: number;
        totalTokens: number;
    };
}

export interface AIConfig {
    model?: AIModel;
    temperature?: number;
    maxTokens?: number;
    apiKey?: string;
}

export interface AIService {
    chat(messages: { role: 'user' | 'assistant' | 'system'; content: string; }[], config?: AIConfig): Promise<AIResponse>;
}

export const AI_PROVIDERS = {
    OPENAI: 'openai',
    ANTHROPIC: 'anthropic',
    DEEPSEEK: 'deepseek',
} as const;

// Default model configurations
export const DEFAULT_MODEL: AIModel = {
    name: 'gpt-4.1-mini',
    provider: 'openai',
    maxTokens: 32768,
};

// Available models for each provider
export const AVAILABLE_MODELS: Record<keyof typeof AI_PROVIDERS, AIModel[]> = {
    OPENAI: [
        {
            name: 'gpt-4.1-mini',
            provider: 'openai',
            maxTokens: 32768,
        },
        {
            name: 'gpt-4.1-nano',
            provider: 'openai',
            maxTokens: 32768,
        },
        {
            name: 'o4-mini',
            provider: 'openai',
            maxTokens: 100000,
        },
    ],
    ANTHROPIC: [
        {
            name: 'claude-3-opus-20240229',
            provider: 'anthropic',
            maxTokens: 200000,
        },
        {
            name: 'claude-3-sonnet-20240229',
            provider: 'anthropic',
            maxTokens: 200000,
        },
        {
            name: 'claude-2.1',
            provider: 'anthropic',
            maxTokens: 100000,
        },
    ],
    DEEPSEEK: [
        {
            name: 'deepseek-chat',
            provider: 'deepseek',
            maxTokens: 32768,
        },
    ],
}; 