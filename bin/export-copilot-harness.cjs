#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');

const ROOT = path.join(__dirname, '..');
const COPILOT_SRC = path.join(ROOT, 'src', 'platform', 'copilot');

const LOCATIONS = {
  project: {
    skills: path.join(ROOT, '.github', 'skills'),
    agents: path.join(ROOT, '.github', 'agents'),
    instructions: path.join(ROOT, '.github', 'instructions'),
    prompts: path.join(ROOT, '.github', 'prompts'),
    hooks: path.join(ROOT, '.github', 'hooks'),
  },
  user: {
    skills: path.join(os.homedir(), '.copilot', 'skills'),
    agents: path.join(os.homedir(), '.copilot', 'agents'),
    instructions: path.join(os.homedir(), '.copilot', 'instructions'),
    hooks: path.join(os.homedir(), '.copilot', 'hooks'),
  },
};

function printHelp() {
  console.log(`
Export Copilot harness customizations

Usage:
  node bin/export-copilot-harness.cjs --project [--skills-pack <meta|shared|ios|android|all>]
  node bin/export-copilot-harness.cjs --user [--skills-pack <meta|shared|ios|android|all>]
  node bin/export-copilot-harness.cjs --workspace <project-root> [--skills-pack <meta|shared|ios|android|all>]
  node bin/export-copilot-harness.cjs --dest <path> [--skills-pack <meta|shared|ios|android|all>]
  node bin/export-copilot-harness.cjs --clean-user

Notes:
  --project writes .github/skills, .github/agents, .github/instructions, .github/prompts, .github/hooks
  --user writes ~/.copilot/skills, ~/.copilot/agents, ~/.copilot/instructions, ~/.copilot/hooks
  --workspace writes <project-root>/.github/skills, agents, instructions, prompts, and hooks
  --clean-user backs up and removes harness-level ~/.copilot agents, skills, instructions, and hooks
  User prompt file location is VS Code profile-specific, so prompts are exported for project and custom --dest only.
  Default skills pack is ios.
`);
}

function parseArgs(argv) {
  const config = {
    scope: 'project',
    dest: null,
    workspace: null,
    cleanUser: false,
    skillsPack: 'ios',
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      config.help = true;
    } else if (arg === '--project') {
      config.scope = 'project';
    } else if (arg === '--user') {
      config.scope = 'user';
    } else if (arg === '--dest' && argv[i + 1]) {
      config.dest = path.resolve(argv[++i]);
    } else if (arg === '--workspace' && argv[i + 1]) {
      config.workspace = path.resolve(argv[++i]);
    } else if (arg === '--clean-user') {
      config.cleanUser = true;
    } else if (arg === '--skills-pack' && argv[i + 1]) {
      config.skillsPack = argv[++i];
    }
  }

  return config;
}

function rmAndCopy(src, dest) {
  if (!fs.existsSync(src)) return 0;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(src, dest, { recursive: true });
  return 1;
}

function copyFlatFiles(srcDir, destDir, extension) {
  if (!fs.existsSync(srcDir)) return 0;
  fs.mkdirSync(destDir, { recursive: true });
  let count = 0;
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(extension)) continue;
    fs.copyFileSync(path.join(srcDir, entry.name), path.join(destDir, entry.name));
    count++;
  }
  return count;
}

function exportInstructions(srcDir, destDir, pack) {
  if (!fs.existsSync(srcDir)) return 0;
  fs.mkdirSync(destDir, { recursive: true });
  if (pack === 'ios' || pack === 'shared' || pack === 'meta') {
    fs.rmSync(path.join(destDir, 'mobile-android.instructions.md'), { force: true });
  }
  if (pack === 'android' || pack === 'shared' || pack === 'meta') {
    fs.rmSync(path.join(destDir, 'mobile-ios.instructions.md'), { force: true });
  }

  let count = 0;
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.instructions.md')) continue;
    if ((pack === 'ios' || pack === 'shared' || pack === 'meta') && entry.name.startsWith('mobile-android')) continue;
    if ((pack === 'android' || pack === 'shared' || pack === 'meta') && entry.name.startsWith('mobile-ios')) continue;
    fs.copyFileSync(path.join(srcDir, entry.name), path.join(destDir, entry.name));
    count++;
  }
  return count;
}

function exportHooks(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return 0;
  fs.rmSync(destDir, { recursive: true, force: true });
  fs.mkdirSync(destDir, { recursive: true });
  fs.cpSync(srcDir, destDir, { recursive: true });
  return fs.readdirSync(destDir, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .length;
}

function parseFrontmatter(markdown) {
  const match = markdown.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) return { frontmatter: '', body: markdown };
  return { frontmatter: match[1], body: markdown.slice(match[0].length) };
}

function frontmatterValue(frontmatter, key) {
  const match = frontmatter.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
  return match ? match[1].trim() : '';
}

function quoteYaml(value) {
  return JSON.stringify(value || '');
}

function titleFromSlug(slug) {
  return slug
    .split(/[-_]+/)
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function agentForPrompt(promptName) {
  if (promptName === 'brainstorm') return 'Brainstormer';
  if (promptName.startsWith('plan')) return 'Planner';
  if (promptName.startsWith('code')) return 'Developer';
  if (promptName.startsWith('cook')) return 'Harness Coordinator';
  if (promptName.includes('test')) return 'Tester';
  if (promptName.includes('review')) return 'Code Reviewer';
  if (promptName.startsWith('redteam')) return 'AI Red Teamer';
  if (promptName.startsWith('ios-build') || promptName.startsWith('ios-sign')) return 'iOS Xcode Build Signing And Dependency Troubleshooting';
  if (promptName.startsWith('ios-deploy')) return 'iOS Fastlane App Store Release And Deployment';
  if (promptName.startsWith('ios-fix-ui')) return 'iOS SwiftUI UIKit UI Builder';
  if (promptName.startsWith('android-build') || promptName.startsWith('android-fix-ci')) return 'Android Gradle Doctor';
  if (promptName.startsWith('android-fix-ui')) return 'Android Compose UI Builder';
  return 'Harness Coordinator';
}

function toolsForPrompt(promptName) {
  if (promptName === 'brainstorm') {
    return "['search/codebase', 'search/usages', 'edit']";
  }
  if (promptName.startsWith('plan')) {
    return "['search/codebase', 'search/usages', 'edit']";
  }
  if (promptName.startsWith('redteam') || promptName.includes('review')) {
    return "['search/codebase', 'search/usages']";
  }
  if (promptName.startsWith('docs')) {
    return "['search/codebase', 'search/usages', 'edit']";
  }
  if (promptName.includes('test') || promptName.includes('build') || promptName.includes('lint')) {
    return "['search/codebase', 'search/usages', 'runCommands', 'read/terminalLastCommand']";
  }
  return "['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']";
}

function planningOnlyGuard(promptName) {
  if (promptName !== 'brainstorm' && !promptName.startsWith('plan')) return [];
  return [
    '## Planning-Only Guardrails',
    '',
    '- This command is a planning command, not an implementation command.',
    '- Do not modify source code, project files, app assets, tests, package manifests, lockfiles, or build configuration.',
    '- Allowed writes only: markdown planning artifacts under `plans/`, `plans/reports/`, or `docs/knowledge/`.',
    '- If Copilot proposes code changes, stop and explain that implementation belongs in `/cook` or `/code` after the plan is approved.',
    '- The expected output is a markdown report/plan plus a short chat summary. No app code should change.',
    '',
  ];
}

function commandToPrompt(srcFile, destFile, promptName) {
  const markdown = fs.readFileSync(srcFile, 'utf8');
  const { frontmatter, body } = parseFrontmatter(markdown);
  const description = frontmatterValue(frontmatter, 'description') || `Run ${promptName} workflow`;
  const argumentHint = frontmatterValue(frontmatter, 'argument-hint');
  const agent = agentForPrompt(promptName);
  const tools = toolsForPrompt(promptName);
  const normalizedBody = body
    .replace(/\$ARGUMENTS/g, 'the user-provided task')
    .replace(/AskUserQuestion/g, 'ask the user')
    .replace(/Task tool with `subagent_type="([^"]+)"`/g, 'the `$1` agent or an equivalent Copilot custom agent')
    .replace(/Spawn parallel Task agents/g, 'Use parallel Copilot custom agents or subagents')
    .replace(/Task agents/g, 'Copilot custom agents or subagents')
    .replace(/Task tool/g, 'Copilot custom agents or subagents')
    .replace(/Write tool/g, 'file editing tools')
    .replace(/Glob/g, 'file search')
    .replace(/Bash/g, 'terminal');

  const content = [
    '---',
    `name: ${quoteYaml(promptName)}`,
    `description: ${quoteYaml(description)}`,
    argumentHint ? `argument-hint: ${quoteYaml(argumentHint)}` : null,
    `agent: ${quoteYaml(agent)}`,
    `tools: ${tools}`,
    '---',
    '',
    `# ${promptName}`,
    '',
    '> Adapted from the original agentic kit command workflow for Copilot prompt files.',
    '',
    '## Copilot Adaptation',
    '',
    '- Treat Claude-specific tool names as intent, not literal APIs.',
    '- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.',
    '- Ask before side-effecting shell, network, deploy, credential, or destructive actions.',
    '',
    ...planningOnlyGuard(promptName),
    normalizedBody.trim(),
    '',
  ].filter(line => line !== null).join('\n');

  fs.mkdirSync(path.dirname(destFile), { recursive: true });
  fs.writeFileSync(destFile, content, 'utf8');
}

function normalizeAgentName(rawName, prefix) {
  const base = rawName ? titleFromSlug(rawName) : 'Agent';
  return prefix ? `${prefix} ${base}` : base;
}

function agentSourceToCopilot(srcFile, destFile, prefix) {
  const markdown = fs.readFileSync(srcFile, 'utf8');
  const { frontmatter, body } = parseFrontmatter(markdown);
  const sourceName = (frontmatterValue(frontmatter, 'name') || path.basename(srcFile, '.md'))
    .replace(/^['"]|['"]$/g, '');
  const description = frontmatterValue(frontmatter, 'description') || `${sourceName} agent`;
  const name = normalizeAgentName(sourceName, prefix);
  const readOnlyAgents = new Set(['brainstormer', 'journal-writer', 'ai-red-teamer', 'ai-safety-reviewer']);
  const tools = readOnlyAgents.has(sourceName)
    ? "['search/codebase', 'search/usages', 'web/fetch']"
    : "['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand', 'web/fetch']";
  const content = [
    '---',
    `name: ${quoteYaml(name)}`,
    `description: ${quoteYaml(description)}`,
    `tools: ${tools}`,
    '---',
    '',
    body.trim(),
    '',
  ].join('\n');

  fs.mkdirSync(path.dirname(destFile), { recursive: true });
  fs.writeFileSync(destFile, content, 'utf8');
}

function exportSourceAgents(destDir, options = {}) {
  const groups = [
    { prefix: '', dir: path.join(ROOT, 'src', 'shared', 'agents'), skip: new Set() },
  ];

  if (options.includeIos !== false) {
    groups.push({
      prefix: 'iOS',
      dir: path.join(ROOT, 'src', 'mobile', 'ios', 'agents'),
      skip: new Set(['planner.md', 'developer.md', 'tester.md', 'code-reviewer.md']),
    });
  }

  if (options.includeAndroid !== false) {
    groups.push({
      prefix: 'Android',
      dir: path.join(ROOT, 'src', 'mobile', 'android', 'agents'),
      skip: new Set(['planner.md', 'developer.md', 'tester.md', 'code-reviewer.md']),
    });
  }

  let count = 0;
  for (const group of groups) {
    if (!fs.existsSync(group.dir)) continue;
    for (const entry of fs.readdirSync(group.dir, { withFileTypes: true })) {
      if (!entry.isFile() || !entry.name.endsWith('.md')) continue;
      if (group.skip.has(entry.name)) continue;
      const base = entry.name.replace(/\.md$/, '');
      const destName = group.prefix ? `${group.prefix.toLowerCase()}-${base}.agent.md` : `${base}.agent.md`;
      agentSourceToCopilot(path.join(group.dir, entry.name), path.join(destDir, destName), group.prefix);
      count++;
    }
  }
  return count;
}

function exportCommandPrompts(destDir, options = {}) {
  fs.mkdirSync(destDir, { recursive: true });
  let count = 0;
  const groups = [
    { prefix: '', dir: path.join(ROOT, 'src', 'shared', 'commands') },
  ];

  if (options.includeIos !== false) {
    groups.push({ prefix: 'ios-', dir: path.join(ROOT, 'src', 'mobile', 'ios', 'commands') });
  }

  if (options.includeAndroid !== false) {
    groups.push({ prefix: 'android-', dir: path.join(ROOT, 'src', 'mobile', 'android', 'commands') });
  }

  for (const group of groups) {
    if (!fs.existsSync(group.dir)) continue;
    for (const entry of fs.readdirSync(group.dir, { withFileTypes: true })) {
      if (!entry.isFile() || !entry.name.endsWith('.md')) continue;
      const base = entry.name.replace(/\.md$/, '');
      const promptName = `${group.prefix}${base}`;
      commandToPrompt(
        path.join(group.dir, entry.name),
        path.join(destDir, `${promptName}.prompt.md`),
        promptName
      );
      count++;
    }
  }

  return count;
}

function listSkillDirs(srcDir) {
  if (!fs.existsSync(srcDir)) return [];
  return fs.readdirSync(srcDir, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => path.join(srcDir, entry.name))
    .filter(skillDir => fs.existsSync(path.join(skillDir, 'SKILL.md')));
}

function skillSources(pack) {
  const meta = [path.join(COPILOT_SRC, 'skills', 'agentic-engineering-kit')];
  const shared = listSkillDirs(path.join(ROOT, 'src', 'shared', 'skills'));
  const ios = listSkillDirs(path.join(ROOT, 'src', 'mobile', 'ios', 'skills'));
  const android = listSkillDirs(path.join(ROOT, 'src', 'mobile', 'android', 'skills'));

  if (pack === 'meta') return meta;
  if (pack === 'shared') return shared;
  if (pack === 'ios') return [...shared, ...ios];
  if (pack === 'android') return [...shared, ...android];
  if (pack === 'all') return [...meta, ...shared, ...ios, ...android];
  throw new Error(`Unknown skills pack: ${pack}`);
}

function validateSkill(skillDir) {
  const skillMd = fs.readFileSync(path.join(skillDir, 'SKILL.md'), 'utf8');
  const frontmatter = skillMd.match(/^---\n([\s\S]*?)\n---/);
  const name = frontmatter && frontmatter[1].match(/^name:\s*(.+)$/m);
  const parsedName = name && name[1].trim().replace(/^['"]|['"]$/g, '');
  if (parsedName !== path.basename(skillDir)) {
    throw new Error(`Skill name mismatch: ${skillDir}`);
  }
}

function exportSkills(destDir, pack) {
  fs.mkdirSync(destDir, { recursive: true });
  cleanupExcludedSkills(destDir, pack);
  let count = 0;
  for (const src of skillSources(pack)) {
    validateSkill(src);
    rmAndCopy(src, path.join(destDir, path.basename(src)));
    count++;
  }
  return count;
}

function cleanupExcludedSkills(destDir, pack) {
  const android = listSkillDirs(path.join(ROOT, 'src', 'mobile', 'android', 'skills')).map(dir => path.basename(dir));
  const ios = listSkillDirs(path.join(ROOT, 'src', 'mobile', 'ios', 'skills')).map(dir => path.basename(dir));
  const remove = [];

  if (pack === 'ios' || pack === 'shared' || pack === 'meta') remove.push(...android);
  if (pack === 'android' || pack === 'shared' || pack === 'meta') remove.push(...ios);

  for (const name of remove) {
    fs.rmSync(path.join(destDir, name), { recursive: true, force: true });
  }
}

function cleanupByPrefix(destDir, extension, prefixes) {
  if (!fs.existsSync(destDir)) return;
  for (const entry of fs.readdirSync(destDir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(extension)) continue;
    if (prefixes.some(prefix => entry.name.startsWith(prefix))) {
      fs.rmSync(path.join(destDir, entry.name), { force: true });
    }
  }
}

function cleanupExcludedAgents(destDir, pack) {
  const prefixes = [];
  if (pack === 'ios' || pack === 'shared' || pack === 'meta') prefixes.push('android-');
  if (pack === 'android' || pack === 'shared' || pack === 'meta') prefixes.push('ios-');
  cleanupByPrefix(destDir, '.agent.md', prefixes);
}

function cleanupExcludedPrompts(destDir, pack) {
  const prefixes = [];
  if (pack === 'ios' || pack === 'shared' || pack === 'meta') prefixes.push('android-');
  if (pack === 'android' || pack === 'shared' || pack === 'meta') prefixes.push('ios-');
  cleanupByPrefix(destDir, '.prompt.md', prefixes);
}

function locationsFor(config) {
  if (config.workspace) {
    const githubDir = path.join(config.workspace, '.github');
    return {
      skills: path.join(githubDir, 'skills'),
      agents: path.join(githubDir, 'agents'),
      instructions: path.join(githubDir, 'instructions'),
      prompts: path.join(githubDir, 'prompts'),
      hooks: path.join(githubDir, 'hooks'),
    };
  }
  if (!config.dest) return LOCATIONS[config.scope];
  return {
    skills: path.join(config.dest, 'skills'),
    agents: path.join(config.dest, 'agents'),
    instructions: path.join(config.dest, 'instructions'),
    prompts: path.join(config.dest, 'prompts'),
    hooks: path.join(config.dest, 'hooks'),
  };
}

function main() {
  const config = parseArgs(process.argv.slice(2));
  if (config.help) {
    printHelp();
    return;
  }

  if (config.cleanUser) {
    const backupRoot = path.join(os.homedir(), '.copilot', 'backups', new Date().toISOString().replace(/[-:]/g, '').replace(/\..+$/, '').replace('T', '-'));
    const names = ['agents', 'skills', 'instructions', 'hooks'];
    fs.mkdirSync(backupRoot, { recursive: true });
    let moved = 0;
    for (const name of names) {
      const src = path.join(os.homedir(), '.copilot', name);
      if (!fs.existsSync(src)) continue;
      fs.renameSync(src, path.join(backupRoot, name));
      moved++;
    }
    console.log(`[copilot-harness] cleaned user-level harness folders=${moved}`);
    console.log(`[copilot-harness] backup -> ${backupRoot}`);
    return;
  }

  const locations = locationsFor(config);
  const skills = exportSkills(locations.skills, config.skillsPack);
  cleanupExcludedAgents(locations.agents, config.skillsPack);
  let agents = copyFlatFiles(path.join(COPILOT_SRC, 'agents'), locations.agents, '.agent.md');
  agents += exportSourceAgents(locations.agents, {
    includeIos: config.skillsPack === 'all' || config.skillsPack === 'ios',
    includeAndroid: config.skillsPack === 'all' || config.skillsPack === 'android',
  });
  const instructions = exportInstructions(path.join(COPILOT_SRC, 'instructions'), locations.instructions, config.skillsPack);
  let prompts = 0;
  if (locations.prompts) {
    cleanupExcludedPrompts(locations.prompts, config.skillsPack);
    prompts += copyFlatFiles(path.join(COPILOT_SRC, 'prompts'), locations.prompts, '.prompt.md');
    prompts += exportCommandPrompts(locations.prompts, {
      includeIos: config.skillsPack === 'all' || config.skillsPack === 'ios',
      includeAndroid: config.skillsPack === 'all' || config.skillsPack === 'android',
    });
  }
  const hooks = exportHooks(path.join(COPILOT_SRC, 'hooks'), locations.hooks);

  console.log(`[copilot-harness] exported scope=${config.workspace ? 'workspace' : config.dest ? 'custom' : config.scope}`);
  console.log(`[copilot-harness] skills=${skills} agents=${agents} instructions=${instructions} prompts=${prompts} hooks=${hooks}`);
  console.log(`[copilot-harness] skills -> ${locations.skills}`);
  console.log(`[copilot-harness] agents -> ${locations.agents}`);
  console.log(`[copilot-harness] instructions -> ${locations.instructions}`);
  if (locations.prompts) console.log(`[copilot-harness] prompts -> ${locations.prompts}`);
  console.log(`[copilot-harness] hooks -> ${locations.hooks}`);
}

try {
  main();
} catch (error) {
  console.error(`[copilot-harness] ERROR: ${error.message}`);
  process.exit(1);
}
