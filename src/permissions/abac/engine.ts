import { z } from "zod";

import { logger } from "@/lib/logger";

// Add logging utility

import policies from "./policies/document-access.json";
import {
	type AttributeContext,
	type Condition,
	type Policy,
	parsedPolicies,
	policySchema,
} from "./types";

// 3. Enhanced Policy Engine
export class PolicyEngine {
	private static policyCache = new Map<string, Policy[]>();
	private static conditionCache = new Map<string, boolean>();
	private static debugMode = false;

	static initialize(debug = false) {
		this.debugMode = debug;
		this.validatePolicies();
		this.buildPolicyCache(parsedPolicies);
		if (this.debugMode) {
			logger.info("PolicyEngine initialized with cache:", this.policyCache);
		}
	}
	private static validatePolicies() {
		const result = z.array(policySchema).safeParse(policies);
		if (!result.success) {
			throw new PolicyValidationError(
				"Invalid policy configuration",
				result.error
			);
		}
	}

	private static buildPolicyCache(policies: Policy[]) {
		policies.forEach((policy) => {
			policy.target.resources.forEach((resource) => {
				policy.target.actions.forEach((action) => {
					const key = this.getCacheKey(resource, action);
					const existing = this.policyCache.get(key) || [];
					this.policyCache.set(key, [...existing, policy]);
				});
			});
		});

		// Convert Map entries to an array before iterating
		Array.from(this.policyCache.entries()).forEach(([key, policies]) => {
			this.policyCache.set(
				key,
				policies.sort((a, b) => b.priority - a.priority)
			);
		});
	}

	static evaluate(context: AttributeContext): boolean {
		if (this.debugMode) {
			logger.debug("Evaluating context:", context);
		}

		try {
			this.validateContext(context);

			const applicablePolicies = this.getApplicablePolicies(
				context.resource.type,
				context.action
			);

			if (this.debugMode) {
				logger.debug("Applicable policies:", applicablePolicies);
			}

			let allowDecision: boolean | null = null;

			for (const policy of applicablePolicies) {
				if (!this.isTargetMatch(policy, context)) continue;

				const cacheKey = this.getConditionCacheKey(policy.id, context);
				let result = this.conditionCache.get(cacheKey);

				if (result === undefined) {
					result = this.checkConditions(policy.conditions, context);
					this.conditionCache.set(cacheKey, result);
				}

				if (result) {
					if (policy.effect === "deny") return false;
					if (allowDecision === null) {
						allowDecision = true;
					}
				}
			}

			return allowDecision ?? false;
		} catch (error) {
			logger.error("Policy evaluation error:", error);
			return false; // Fail-safe default
		}
	}

	private static getApplicablePolicies(
		resource: string,
		action: string
	): Policy[] {
		const key = this.getCacheKey(resource, action);
		return this.policyCache.get(key) || [];
	}

	private static isTargetMatch(
		policy: Policy,
		context: AttributeContext
	): boolean {
		const { user } = context;
		return (
			(!policy.target.roles ||
				policy.target.roles.some((r) => user.roles.includes(r))) &&
			policy.target.resources.includes(context.resource.type) &&
			policy.target.actions.includes(context.action)
		);
	}

	private static checkConditions(
		condition: Condition,
		context: AttributeContext
	): boolean {
		switch (condition.type) {
			case "allOf":
				return condition.conditions.every((c) =>
					this.checkConditions(c, context)
				);
			case "anyOf":
				return condition.conditions.some((c) =>
					this.checkConditions(c, context)
				);
			case "not":
				return !this.checkConditions(condition.condition, context);
			case "attribute":
				return this.evaluateCondition(
					condition.attribute,
					condition.operator,
					condition.value,
					context
				);
			default:
				throw new PolicyEvaluationError("Invalid condition structure");
		}
	}

	private static evaluateCondition(
		attributePath: string,
		operator: string,
		expectedValue: any,
		context: AttributeContext
	): boolean {
		const actualValue = this.getAttributeValue(attributePath, context);
		return this.applyOperator(operator, actualValue, expectedValue);
	}

	private static getAttributeValue(
		path: string,
		context: AttributeContext
	): any {
		const [scope, ...keys] = path.split(".");
		switch (scope) {
			case "user":
				return keys.reduce((obj, key) => obj?.[key], context.user);
			case "resource":
				return keys.reduce((obj, key) => obj?.[key], context.resource);
			case "environment":
				return keys.reduce((obj, key) => obj?.[key], context.environment);
			default:
				throw new PolicyEvaluationError(`Invalid attribute scope: ${scope}`);
		}
	}

	private static applyOperator(op: string, a: any, b: any): boolean {
		switch (op.toLowerCase()) {
			case "equals":
				return a === b;
			case "notequals":
				return a !== b;
			case "in":
				return Array.isArray(b) && b.includes(a);
			case "notin":
				return Array.isArray(b) && !b.includes(a);
			case "greaterthan":
				return a > b;
			case "lessthan":
				return a < b;
			case "contains":
				return typeof a === "string" && a.includes(b);
			case "startswith":
				return typeof a === "string" && a.startsWith(b);
			case "endswith":
				return typeof a === "string" && a.endsWith(b);
			default:
				throw new PolicyEvaluationError(`Unsupported operator: ${op}`);
		}
	}

	private static getCacheKey(resource: string, action: string): string {
		return `${resource}:${action}`;
	}

	private static getConditionCacheKey(
		policyId: string,
		context: AttributeContext
	): string {
		return `${policyId}:${JSON.stringify(context)}`;
	}

	// Add new methods for enhanced functionality
	private static validateContext(context: AttributeContext): void {
		if (!context.user || !context.resource || !context.action) {
			throw new PolicyEvaluationError(
				"Invalid context: missing required fields"
			);
		}
	}

	static clearCache(): void {
		this.policyCache.clear();
		this.conditionCache.clear();
		if (this.debugMode) {
			logger.info("Policy cache cleared");
		}
	}

	static addPolicy(policy: Policy): void {
		try {
			// Validate single policy
			const result = policySchema.safeParse(policy);
			if (!result.success) {
				throw new PolicyValidationError("Invalid policy", result.error);
			}

			// Add to cache
			policy.target.resources.forEach((resource) => {
				policy.target.actions.forEach((action) => {
					const key = this.getCacheKey(resource, action);
					const existing = this.policyCache.get(key) || [];
					this.policyCache.set(
						key,
						[...existing, policy].sort((a, b) => b.priority - a.priority)
					);
				});
			});

			if (this.debugMode) {
				logger.info("Policy added:", policy);
			}
		} catch (error) {
			logger.error("Error adding policy:", error);
			throw error;
		}
	}

	// Add method to handle policy conflicts
	private static resolvePolicyConflicts(policies: Policy[]): Policy[] {
		return policies.reduce((acc, current) => {
			const existing = acc.find(
				(p) =>
					p.target.resources.some((r) =>
						current.target.resources.includes(r)
					) && p.target.actions.some((a) => current.target.actions.includes(a))
			);

			if (existing) {
				return existing.priority >= current.priority
					? acc
					: [...acc.filter((p) => p !== existing), current];
			}

			return [...acc, current];
		}, [] as Policy[]);
	}

	// Add method for policy removal
	static removePolicy(policyId: string): void {
		let removed = false;
		this.policyCache.forEach((policies, key) => {
			const filtered = policies.filter((p) => p.id !== policyId);
			if (filtered.length !== policies.length) {
				this.policyCache.set(key, filtered);
				removed = true;
			}
		});

		if (this.debugMode) {
			logger.info(`Policy ${policyId} ${removed ? "removed" : "not found"}`);
		}
	}

	// Add method to export current policy state
	static exportPolicies(): Policy[] {
		const policies = new Set<Policy>();
		this.policyCache.forEach((policyArray) => {
			policyArray.forEach((policy) => policies.add(policy));
		});
		return Array.from(policies);
	}
}

// Custom Errors
class PolicyValidationError extends Error {
	constructor(
		message: string,
		public readonly zodError: z.ZodError
	) {
		super(`${message}: ${zodError.errors.map((e) => e.message).join(", ")}`);
		this.name = "PolicyValidationError";
	}
}

class PolicyEvaluationError extends Error {
	constructor(message: string) {
		super(message);
		this.name = "PolicyEvaluationError";
	}
}

// Initialize the engine
PolicyEngine.initialize();
