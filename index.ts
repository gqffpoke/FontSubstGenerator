import { mkdir } from "node:fs/promises";
import { YAML } from "bun";
import { assertIsConfig, type Config } from "./src/types/config";

const main = async (configPath: string, outfile: string): Promise<void> => {
	const config = await loadConfig(configPath);
	console.log(`parsed ${config.rules.length} rules from ${configPath}`);
	console.log();

	const regfile = constructRegfile(config);

	await mkdir(outfile.split("/").slice(0, -1).join("/"), { recursive: true });

	await Bun.write(outfile, regfile);
	console.log(`wrote registry file to ${outfile}`);
};

const loadConfig = async (path: string): Promise<Config> => {
	const configText = await Bun.file(path).text();

	const config = YAML.parse(configText);
	assertIsConfig(config);

	return config;
};

const constructRegfile = (config: Config): string => {
	let contents =
		"\ufeffWindows Registry Editor Version 5.00\r\n\r\n[HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\FontSubstitutes]\r\n";
	for (const rule of config.rules) {
		for (const key of rule.keys) {
			contents += `"${key}"="${rule.value}"\r\n`;
		}
	}
	return contents;
};

if (import.meta.main) {
	await main("config/config.yaml", "output/output.reg");
}
