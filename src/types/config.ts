import * as z from "zod";

export const Rule = z
	.object({
		description: z.string(),
		keys: z.array(z.string()).readonly(),
		value: z.string(),
	})
	.readonly();
export type Rule = z.infer<typeof Rule>;

export const Config = z.object({ rules: z.array(Rule).readonly() }).readonly();
export type Config = z.infer<typeof Config>;

export function assertIsConfig(object: unknown): asserts object is Config {
	Config.parse(object);
}
