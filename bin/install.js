#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');
const inquirer = require('inquirer');

async function main() {
  console.log('🤖 MBTI Coding Agents Installer (Gemini CLI)\n');

  const answers = await inquirer.prompt([
    {
      type: 'checkbox',
      name: 'components',
      message: 'Select components to install for Gemini CLI (~/.gemini/):',
      choices: [
        { name: 'MBTI Agents (16 specialized coding agents)', value: 'agents', checked: true },
        { name: 'Commands (Squad, Battle, My-Coding-MBTI)', value: 'commands', checked: true }
      ],
      validate: function(answer) {
        if (answer.length < 1) return 'You must choose at least one component.';
        return true;
      }
    }
  ]);

  let totalInstalled = 0;
  if (answers.components.includes('agents')) {
    totalInstalled += installAgents(
      path.join('gemini-cli', 'agents'),
      path.join(os.homedir(), '.gemini', 'agents'),
      'Gemini CLI'
    );
  }
  if (answers.components.includes('commands')) {
    totalInstalled += installCommands(
      path.join('commands'),
      path.join(os.homedir(), '.gemini', 'commands'),
      'Gemini CLI'
    );
  }
  console.log(`\n🎉 Done! Installed ${totalInstalled} file(s).`);
}

function installAgents(sourceRel, targetDir, platformName) {
  console.log(`\n📦 Installing agents for ${platformName}...`);
  const sourceDir = path.join(__dirname, '..', sourceRel);
  if (!fs.existsSync(sourceDir)) {
    console.error(`❌ Source directory ${sourceRel} not found`);
    return 0;
  }
  fs.mkdirSync(targetDir, { recursive: true });
  const files = fs.readdirSync(sourceDir).filter((f) => f.endsWith('.md'));
  for (const file of files) {
    fs.copyFileSync(path.join(sourceDir, file), path.join(targetDir, file));
  }
  console.log(`✅ Installed ${files.length} agents to ${targetDir}`);
  return files.length;
}

function installCommands(sourceRel, targetDir, platformName) {
  console.log(`\n⚡ Installing commands for ${platformName}...`);
  const sourceDir = path.join(__dirname, '..', sourceRel);
  if (!fs.existsSync(sourceDir)) {
    console.error(`❌ Source directory ${sourceRel} not found`);
    return 0;
  }
  fs.mkdirSync(targetDir, { recursive: true });
  const files = fs.readdirSync(sourceDir).filter((f) => f.endsWith('.md'));
  for (const file of files) {
    fs.copyFileSync(path.join(sourceDir, file), path.join(targetDir, file));
  }
  console.log(`✅ Installed ${files.length} commands to ${targetDir}`);
  return files.length;
}

main().catch((err) => {
  console.error('❌ Installation failed:', err);
  process.exit(1);
});
