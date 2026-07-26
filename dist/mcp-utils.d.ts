/**
 * Standardized MCP server utilities (build plan §5.2)
 * Every MCP server should follow the same five-step shape:
 * 1. Validate inputs with zod
 * 2. Call the real system
 * 3. Compute confidence score
 * 4. Write to Context Engine
 * 5. Return result
 */
import { AgentResult } from "./shared-types/index.js";
export interface MCPToolResult {
    content: Array<{
        type: "text" | "image" | "resource";
        text?: string;
        data?: unknown;
    }>;
}
/**
 * Helper to write MCP tool results to Context Engine via HTTP
 * @param baseUrl - Context Engine base URL (e.g., http://localhost:3001)
 */
export declare function writeToContextEngine(baseUrl: string, result: Partial<AgentResult>): Promise<void>;
/**
 * Helper to format tool results as MCP responses
 */
export declare function toMCPResponse(data: unknown): MCPToolResult;
/**
 * Helper to format errors as MCP error responses
 */
export declare function toMCPError(message: string): MCPToolResult;
//# sourceMappingURL=mcp-utils.d.ts.map