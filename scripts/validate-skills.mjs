import { readFile, readdir, stat } from 'node:fs/promises';
import { join, posix, resolve, win32 } from 'node:path';
import { fileURLToPath } from 'node:url';

import { parse } from 'yaml';

export const CANONICAL_SKILLS = [
  { name: 'github-contributing', requiredFiles: ['SKILL.md', 'agents/openai.yaml'] },
  { name: 'github-for-ado-users', requiredFiles: ['SKILL.md', 'agents/openai.yaml', 'jira.md', 'migration-planning.md'] },
  { name: 'github-for-gitlab-users', requiredFiles: ['SKILL.md', 'agents/openai.yaml'] },
  { name: 'github-hygiene', requiredFiles: ['SKILL.md', 'agents/openai.yaml', 'batch-merge-and-dependabot.md', 'pr-reviews-and-recovery.md', 'sub-issues.md'] },
  { name: 'github-issue-first', requiredFiles: ['SKILL.md', 'agents/openai.yaml', 'decisions-and-discussions.md', 'issue-types-and-templates.md'] },
  { name: 'github-pr-review', requiredFiles: ['SKILL.md', 'agents/openai.yaml'] },
  { name: 'github-projects', requiredFiles: ['SKILL.md', 'agents/openai.yaml'] },
  { name: 'github-releases', requiredFiles: ['SKILL.md', 'agents/openai.yaml'] },
  { name: 'github-repo-bootstrap', requiredFiles: ['SKILL.md', 'agents/openai.yaml'] },
  {
    name: 'github-repo-configure',
    requiredFiles: [
      'SKILL.md',
      'agents/openai.yaml',
      'templates/bug.yml',
      'templates/improvement.yml',
      'templates/config.yml',
      'templates/pull_request_template.md',
    ],
  },
  {
    name: 'github-repo-review',
    requiredFiles: ['SKILL.md', 'agents/openai.yaml', 'review-prompt.md'],
  },
  { name: 'github-security-response', requiredFiles: ['SKILL.md', 'agents/openai.yaml'] },
];

const CANONICAL_NAMES = CANONICAL_SKILLS.map(({ name }) => name);

// A skill is installed or exported on its own, without this repository's
// docs/, education/, or ADRs, and without any third-party plugin. A reference
// to one of those therefore dangles on a consumer machine (#119). Pointers
// that are deliberately repository-specific carry this marker on the same line.
export const REPOSITORY_ONLY_MARKER = '(this repository only)';

export function findPortabilityProblems(source) {
  const problems = [];
  let inFence = false;
  source.split(/\r?\n/).forEach((text, index) => {
    if (/^\s*(?:```|~~~)/.test(text)) {
      inFence = !inFence;
      return;
    }
    if (inFence) {
      return;
    }
    const marked = text.includes(REPOSITORY_ONLY_MARKER);
    for (const match of text.matchAll(/`([^`]+)`/g)) {
      const token = match[1];
      if (/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*:[a-z][a-z0-9]*(?:-[a-z0-9]+)+$/.test(token)) {
        problems.push({
          line: index + 1,
          message: `plugin reference \`${token}\` is not a skill in this roster; inline the guidance instead`,
        });
      } else if (!marked && /^(?:docs|education|platforms)\/[^\s*…]+\.[A-Za-z0-9]+$/.test(token)) {
        problems.push({
          line: index + 1,
          message: `\`${token}\` exists only in this repository and is not installed with the skill; inline the guidance or mark it ${REPOSITORY_ONLY_MARKER}`,
        });
      }
    }
    const adr = text.match(/\bADR \d{4}\b/);
    if (adr && !marked) {
      problems.push({
        line: index + 1,
        message: `${adr[0]} is not installed with the skill; state the reasoning inline or mark it ${REPOSITORY_ONLY_MARKER}`,
      });
    }
  });
  return problems;
}

// Agent Skills platforms cap the frontmatter description at 1024 characters
// (VS Code and Copilot document the limit); a longer one can be truncated or
// rejected, which hides the "when to use" trigger the skill depends on (#129).
export const MAX_DESCRIPTION_LENGTH = 1024;

export function findDescriptionProblems(description) {
  if (typeof description !== 'string' || description.trim() === '') {
    return ['frontmatter description is missing or empty'];
  }
  if (description.length > MAX_DESCRIPTION_LENGTH) {
    return [
      `frontmatter description is ${description.length} characters; the limit is ${MAX_DESCRIPTION_LENGTH}`,
    ];
  }
  return [];
}

// A skill is loaded into an assistant's context when it triggers, so a very long
// one costs every task that uses it (#139). This is a warning, not a failure:
// length alone is not a defect, but it is worth seeing in every run.
export const SKILL_LENGTH_WARNING_LINES = 400;

export function findLengthWarning(source) {
  const lines = source.split(/\r?\n/).length;
  return lines > SKILL_LENGTH_WARNING_LINES
    ? `SKILL.md is ${lines} lines, over ${SKILL_LENGTH_WARNING_LINES}; consider moving detail into a companion file (#139).`
    : null;
}

export function findDefaultPromptProblems(defaultPrompt, skillName) {
  if (typeof defaultPrompt !== 'string' || !defaultPrompt.includes(`$${skillName}`)) {
    return [`interface.default_prompt must invoke the skill as $${skillName}`];
  }
  return [];
}

// An inline-code `github-...` token outside a code fence must name a skill in
// the roster, or a rename leaves a cross-reference pointing at nothing (#129).
// `github-actions` is a label, not a skill.
const NON_SKILL_GITHUB_TOKENS = new Set(['github-actions']);

export function findUnknownSkillReferences(source, skillNames = CANONICAL_NAMES) {
  const known = new Set(skillNames);
  const problems = [];
  let inFence = false;
  source.split(/\r?\n/).forEach((text, index) => {
    if (/^\s*(?:```|~~~)/.test(text)) {
      inFence = !inFence;
      return;
    }
    if (inFence) {
      return;
    }
    for (const match of text.matchAll(/`([^`]+)`/g)) {
      const token = match[1];
      if (
        /^github-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(token) &&
        !known.has(token) &&
        !NON_SKILL_GITHUB_TOKENS.has(token)
      ) {
        problems.push({
          line: index + 1,
          message: `\`${token}\` is not a skill in this roster; fix the reference or rename it`,
        });
      }
    }
  });
  return problems;
}

async function isFile(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

function parseFrontmatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) {
    throw new Error('missing YAML frontmatter');
  }
  return parse(match[1]);
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isSafeRelativePath(path) {
  return (
    typeof path === 'string' &&
    path.length > 0 &&
    !path.includes('\\') &&
    !posix.isAbsolute(path) &&
    !win32.isAbsolute(path) &&
    win32.parse(path).root === '' &&
    posix.normalize(path) === path &&
    path !== '.' &&
    !path.startsWith('../')
  );
}

export async function validateRepository(root = process.cwd()) {
  const errors = [];
  const warnings = [];
  const inventoryPath = join(root, 'contracts', 'skill-inventory.json');
  let inventory;

  try {
    inventory = JSON.parse(await readFile(inventoryPath, 'utf8'));
  } catch (error) {
    errors.push(`Cannot load skill inventory: ${error.message}`);
    return { errors, warnings, skills: [] };
  }

  if (!isObject(inventory)) {
    errors.push('Skill inventory must be a JSON object.');
    return { errors, warnings, skills: [] };
  }
  if (inventory.schemaVersion !== 1) {
    errors.push('Skill inventory schemaVersion must be 1.');
  }

  try {
    const packageData = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
    if (
      typeof inventory.packageVersion !== 'string' ||
      inventory.packageVersion.length === 0 ||
      inventory.packageVersion !== packageData.version
    ) {
      errors.push('Skill inventory packageVersion must match package.json version.');
    }
  } catch (error) {
    errors.push(`Cannot validate skill inventory packageVersion: ${error.message}`);
  }

  const skills = Array.isArray(inventory.skills) ? inventory.skills : [];
  if (!Array.isArray(inventory.skills)) {
    errors.push('Skill inventory must contain a skills array.');
  }

  const validEntries = [];
  const registeredNames = [];
  const seenNames = new Set();
  for (const [index, skill] of skills.entries()) {
    if (!isObject(skill)) {
      errors.push(`Inventory skill entry at index ${index} must be an object.`);
      continue;
    }
    if (typeof skill.name !== 'string' || skill.name.length === 0) {
      errors.push(`Inventory skill entry at index ${index} must have a non-empty string name.`);
      continue;
    }
    registeredNames.push(skill.name);
    if (seenNames.has(skill.name)) {
      errors.push(`Duplicate skill name in inventory: ${skill.name}`);
    }
    seenNames.add(skill.name);

    if (!Array.isArray(skill.requiredFiles)) {
      errors.push(`Inventory skill ${skill.name} requiredFiles must be an array.`);
      validEntries.push({ name: skill.name, requiredFiles: [] });
      continue;
    }

    const safeFiles = [];
    const seenFiles = new Set();
    for (const requiredFile of skill.requiredFiles) {
      if (!isSafeRelativePath(requiredFile)) {
        errors.push(`Skill ${skill.name} has unsafe required file path: ${String(requiredFile)}`);
        continue;
      }
      if (seenFiles.has(requiredFile)) {
        errors.push(`Skill ${skill.name} has duplicate required file path: ${requiredFile}`);
        continue;
      }
      seenFiles.add(requiredFile);
      safeFiles.push(requiredFile);
    }
    validEntries.push({ name: skill.name, requiredFiles: safeFiles });
  }

  const uniqueRegisteredNames = [...new Set(registeredNames)].sort();
  if (
    uniqueRegisteredNames.length !== CANONICAL_NAMES.length ||
    uniqueRegisteredNames.some((name, index) => name !== CANONICAL_NAMES[index])
  ) {
    errors.push(`Inventory must contain exactly the canonical skill names: ${CANONICAL_NAMES.join(', ')}`);
  }

  const canonicalByName = new Map(CANONICAL_SKILLS.map((skill) => [skill.name, skill]));
  for (const skill of validEntries) {
    const canonical = canonicalByName.get(skill.name);
    if (!canonical) {
      continue;
    }
    for (const mandatoryFile of canonical.requiredFiles) {
      if (!skill.requiredFiles.includes(mandatoryFile)) {
        errors.push(`Skill ${skill.name} inventory is missing mandatory required file ${mandatoryFile}.`);
      }
    }
  }

  let actualNames = [];
  try {
    actualNames = (await readdir(join(root, 'skills'), { withFileTypes: true }))
      .filter((entry) => entry.isDirectory() && entry.name.startsWith('github-'))
      .map((entry) => entry.name)
      .sort();
  } catch (error) {
    errors.push(`Cannot inspect skills directory: ${error.message}`);
  }

  const canonicalNameSet = new Set(CANONICAL_NAMES);
  for (const name of actualNames) {
    if (!canonicalNameSet.has(name)) {
      errors.push(`Unregistered skill directory: ${name}`);
    }
  }

  const entriesByName = new Map(validEntries.map((skill) => [skill.name, skill]));
  for (const canonical of CANONICAL_SKILLS) {
    const skillRoot = join(root, 'skills', canonical.name);
    if (!actualNames.includes(canonical.name)) {
      errors.push(`Registered skill directory is missing: ${canonical.name}`);
      continue;
    }

    const checkedFiles = new Set();
    for (const requiredFile of canonical.requiredFiles) {
      checkedFiles.add(requiredFile);
      if (!(await isFile(join(skillRoot, requiredFile)))) {
        errors.push(`Skill ${canonical.name} is missing mandatory file ${requiredFile}`);
      }
    }
    for (const requiredFile of entriesByName.get(canonical.name)?.requiredFiles ?? []) {
      if (!checkedFiles.has(requiredFile) && !(await isFile(join(skillRoot, requiredFile)))) {
        errors.push(`Skill ${canonical.name} is missing required file ${requiredFile}`);
      }
    }

    const skillPath = join(skillRoot, 'SKILL.md');
    if (await isFile(skillPath)) {
      try {
        const skillSource = await readFile(skillPath, 'utf8');
        const lengthWarning = findLengthWarning(skillSource);
        if (lengthWarning) {
          warnings.push(`Skill ${canonical.name} ${lengthWarning}`);
        }
        const frontmatter = parseFrontmatter(skillSource);
        if (frontmatter?.name !== canonical.name) {
          errors.push(`Skill ${canonical.name} frontmatter name must match its directory.`);
        }
        for (const problem of findDescriptionProblems(frontmatter?.description)) {
          errors.push(`Skill ${canonical.name} ${problem}.`);
        }
      } catch (error) {
        errors.push(`Skill ${canonical.name} frontmatter is invalid: ${error.message}`);
      }
    }

    for (const requiredFile of canonical.requiredFiles.filter((file) => file.endsWith('.md'))) {
      const filePath = join(skillRoot, requiredFile);
      if (!(await isFile(filePath))) {
        continue;
      }
      const fileSource = await readFile(filePath, 'utf8');
      for (const problem of [
        ...findPortabilityProblems(fileSource),
        ...findUnknownSkillReferences(fileSource),
      ]) {
        errors.push(`Skill ${canonical.name} ${requiredFile}:${problem.line}: ${problem.message}`);
      }
    }

    const metadataPath = join(skillRoot, 'agents', 'openai.yaml');
    if (await isFile(metadataPath)) {
      try {
        const metadata = parse(await readFile(metadataPath, 'utf8'));
        for (const problem of findDefaultPromptProblems(
          metadata?.interface?.default_prompt,
          canonical.name,
        )) {
          errors.push(`Skill ${canonical.name} agents/openai.yaml: ${problem}.`);
        }
        for (const field of ['display_name', 'short_description', 'default_prompt']) {
          const value = metadata?.interface?.[field];
          if (typeof value !== 'string' || value.trim() === '') {
            errors.push(
              `Skill ${canonical.name} agents/openai.yaml requires non-empty interface.${field}`,
            );
          }
        }
      } catch (error) {
        errors.push(`Skill ${canonical.name} agents/openai.yaml is invalid: ${error.message}`);
      }
    }
  }

  return { errors, warnings, skills };
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : '';
if (invokedPath === fileURLToPath(import.meta.url)) {
  const result = await validateRepository();
  for (const error of result.errors) {
    console.error(`ERROR: ${error}`);
  }
  for (const warning of result.warnings) {
    console.warn(`WARNING: ${warning}`);
  }
  console.log(
    `Validated ${result.skills.length} skills: ${result.errors.length} errors, ${result.warnings.length} warnings.`,
  );
  if (result.errors.length > 0) {
    process.exitCode = 1;
  }
}
