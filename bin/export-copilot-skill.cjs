#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');

const ROOT = path.join(__dirname, '..');
const META_SKILL = path.join(ROOT, 'src', 'platform', 'copilot', 'skills', 'agentic-engineering-kit');
const SKILL_SOURCES = {
  shared: path.join(ROOT, 'src', 'shared', 'skills'),
  ios: path.join(ROOT, 'src', 'mobile', 'ios', 'skills'),
  android: path.join(ROOT, 'src', 'mobile', 'android', 'skills'),
};
const DEFAULT_ROOT_DEST = path.join(ROOT, 'dist', 'copilot-skills');
const PROJECT_ROOT_DEST = path.join(ROOT, '.github', 'skills');
const USER_ROOT_DEST = path.join(os.homedir(), '.copilot', 'skills');

function printHelp() {
  console.log(`
Export Copilot agent skill

Usage:
  node bin/export-copilot-skill.cjs [--dest <path>] [--pack <meta|shared|ios|android|all>]
  node bin/export-copilot-skill.cjs --project [--pack <meta|shared|ios|android|all>]
  node bin/export-copilot-skill.cjs --user [--pack <meta|shared|ios|android|all>]

Default:
  dist/copilot-skills/agentic-engineering-kit

Locations:
  --project  .github/skills/
  --user     ~/.copilot/skills/

Packs:
  meta       Export only agentic-engineering-kit
  shared     Export shared skills
  ios        Export shared + iOS skills
  android    Export shared + Android skills
  all        Export meta + shared + iOS + Android skills
`);
}

function parseArgs(argv) {
  const config = {
    rootDest: DEFAULT_ROOT_DEST,
    explicitDest: null,
    help: false,
    pack: 'meta',
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      config.help = true;
    } else if (arg === '--project') {
      config.rootDest = PROJECT_ROOT_DEST;
    } else if (arg === '--user') {
      config.rootDest = USER_ROOT_DEST;
    } else if (arg === '--pack' && argv[i + 1]) {
      config.pack = argv[++i];
    } else if (arg === '--dest' && argv[i + 1]) {
      config.explicitDest = path.resolve(argv[++i]);
    }
  }
  return config;
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  if (fs.existsSync(dest)) {
    fs.rmSync(dest, { recursive: true, force: true });
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.cpSync(src, dest, { recursive: true });
}

function listSkillDirs(srcDir) {
  if (!fs.existsSync(srcDir)) return [];
  return fs.readdirSync(srcDir, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => path.join(srcDir, entry.name))
    .filter(skillDir => fs.existsSync(path.join(skillDir, 'SKILL.md')));
}

function getPackSources(pack) {
  if (pack === 'meta') return [META_SKILL];
  if (pack === 'shared') return listSkillDirs(SKILL_SOURCES.shared);
  if (pack === 'ios') return [...listSkillDirs(SKILL_SOURCES.shared), ...listSkillDirs(SKILL_SOURCES.ios)];
  if (pack === 'android') return [...listSkillDirs(SKILL_SOURCES.shared), ...listSkillDirs(SKILL_SOURCES.android)];
  if (pack === 'all') {
    return [
      META_SKILL,
      ...listSkillDirs(SKILL_SOURCES.shared),
      ...listSkillDirs(SKILL_SOURCES.ios),
      ...listSkillDirs(SKILL_SOURCES.android),
    ];
  }
  throw new Error(`Unknown pack: ${pack}`);
}

function validateSkillName(skillDir) {
  const skillMd = fs.readFileSync(path.join(skillDir, 'SKILL.md'), 'utf8');
  const frontmatter = skillMd.match(/^---\n([\s\S]*?)\n---/);
  const name = frontmatter && frontmatter[1].match(/^name:\s*(.+)$/m);
  const parsedName = name && name[1].trim().replace(/^['"]|['"]$/g, '');
  const folderName = path.basename(skillDir);
  if (parsedName !== folderName) {
    throw new Error(`Skill name mismatch: ${skillDir} has name "${parsedName}"`);
  }
}

function main() {
  const config = parseArgs(process.argv.slice(2));
  if (config.help) {
    printHelp();
    return;
  }

  const sources = getPackSources(config.pack);
  if (sources.length === 0) {
    throw new Error(`No skills found for pack: ${config.pack}`);
  }

  const rootDest = config.explicitDest || config.rootDest;
  const exported = [];
  for (const src of sources) {
    validateSkillName(src);
    const dest = config.pack === 'meta' && config.explicitDest
      ? rootDest
      : path.join(rootDest, path.basename(src));
    copyDir(src, dest);
    exported.push(dest);
  }

  console.log(`[copilot-skill] exported ${exported.length} skill(s) to: ${rootDest}`);
  for (const dest of exported) {
    console.log(`  - ${dest}`);
  }
  console.log('[copilot-skill] VS Code discovers project skills in .github/skills/ and personal skills in ~/.copilot/skills/.');
}

try {
  main();
} catch (error) {
  console.error(`[copilot-skill] ERROR: ${error.message}`);
  process.exit(1);
}
