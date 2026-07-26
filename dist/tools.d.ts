import { ExecutionContext } from "@nitrostack/core";
export declare class RiskEngineTools {
    calculateVar(input: {
        user_id: string;
        confidence_level?: number;
        workflow_id?: string;
    }, ctx?: ExecutionContext): Promise<import("./mcp-utils.js").MCPToolResult>;
    calculateSharpe(input: {
        user_id: string;
        workflow_id?: string;
    }, ctx?: ExecutionContext): Promise<import("./mcp-utils.js").MCPToolResult>;
    getExposureAnalysis(input: {
        user_id: string;
        workflow_id?: string;
    }, ctx?: ExecutionContext): Promise<import("./mcp-utils.js").MCPToolResult>;
}
//# sourceMappingURL=tools.d.ts.map