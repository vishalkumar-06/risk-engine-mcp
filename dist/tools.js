var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ToolDecorator as Tool } from "@nitrostack/core";
import { z } from "zod";
import { v4 as uuidv4 } from "uuid";
import { writeToContextEngine, toMCPResponse } from "./mcp-utils.js";
const contextEngineUrl = process.env.CONTEXT_ENGINE_URL || "http://localhost:3001";
export class RiskEngineTools {
    async calculateVar(input, ctx) {
        const var_result = {
            user_id: input.user_id,
            var_amount: Math.random() * 100000 + 50000,
            confidence_level: input.confidence_level || 0.95,
            time_horizon: "1 day",
        };
        const result = {
            id: uuidv4(),
            workflow_id: input.workflow_id || uuidv4(),
            agent_type: "risk",
            result_data: var_result,
            confidence_score: 0.94,
        };
        writeToContextEngine(contextEngineUrl, result).catch(console.error);
        return toMCPResponse(var_result);
    }
    async calculateSharpe(input, ctx) {
        const sharpe_result = {
            user_id: input.user_id,
            sharpe_ratio: Math.random() * 3 - 1,
            annual_return: Math.random() * 0.2,
            annual_volatility: Math.random() * 0.15 + 0.05,
        };
        const result = {
            id: uuidv4(),
            workflow_id: input.workflow_id || uuidv4(),
            agent_type: "risk",
            result_data: sharpe_result,
            confidence_score: 0.92,
        };
        writeToContextEngine(contextEngineUrl, result).catch(console.error);
        return toMCPResponse(sharpe_result);
    }
    async getExposureAnalysis(input, ctx) {
        const exposure = {
            user_id: input.user_id,
            sector_exposure: {
                technology: Math.random() * 0.4,
                healthcare: Math.random() * 0.3,
                financials: Math.random() * 0.3,
            },
            country_exposure: {
                USA: Math.random() * 0.7 + 0.3,
                EUR: Math.random() * 0.3,
            },
            currency_exposure: {
                USD: 0.9,
                EUR: 0.1,
            },
        };
        const result = {
            id: uuidv4(),
            workflow_id: input.workflow_id || uuidv4(),
            agent_type: "risk",
            result_data: exposure,
            confidence_score: 0.89,
        };
        writeToContextEngine(contextEngineUrl, result).catch(console.error);
        return toMCPResponse(exposure);
    }
}
__decorate([
    Tool({
        name: "calculate_var",
        description: "Calculate Value at Risk (VaR) for portfolio",
        inputSchema: z.object({
            user_id: z.string().uuid(),
            confidence_level: z.number().min(0.9).max(0.99).default(0.95),
            workflow_id: z.string().optional(),
        }),
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], RiskEngineTools.prototype, "calculateVar", null);
__decorate([
    Tool({
        name: "calculate_sharpe",
        description: "Calculate Sharpe ratio and risk-adjusted return metrics",
        inputSchema: z.object({
            user_id: z.string().uuid(),
            workflow_id: z.string().optional(),
        }),
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], RiskEngineTools.prototype, "calculateSharpe", null);
__decorate([
    Tool({
        name: "get_exposure_analysis",
        description: "Analyze sector, country, and currency risk exposure",
        inputSchema: z.object({
            user_id: z.string().uuid(),
            workflow_id: z.string().optional(),
        }),
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], RiskEngineTools.prototype, "getExposureAnalysis", null);
//# sourceMappingURL=tools.js.map