#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');
const inquirer = require('inquirer');

async function main() {
  console.log('🗑️  MBTI Coding Agents Uninstaller (Gemini CLI)\n');

  const answers = await inquirer.prompt([
    {
      type: 'checkbox',
      name: 'components',
      message: 'Select components to uninstall from Gemini CLI (~/.gemini/):',
      choices: [
        { name: 'MBTI Agents', value: 'agents', checked: true },
        { name: 'Commands (Squad, Battle, My-Coding-MBTI)', value: 'commands', checked: true }
      ],
      validate: function(answer) {
        if (answer.length < 1) return 'You must choose at least one component.';
        return true;
      }
    }
  ]);

  let totalRemoved = 0;
  if (answers.components.includes('agents')) {
    totalRemoved += removeMatchingFiles(
      path.join(__dirname, '..', 'gemini-cli', 'agents'),
      path.join(os.homedir(), '.gemini', 'agents'),
      'agents'
    );
  }
  if (answers.components.includes('commands')) {
    totalRemoved += removeMatchingFiles(
      path.join(__dirname, '..', 'commands'),
      path.join(os.homedir(), '.gemini', 'commands'),
      'commands'
    );
  }
  console.log(`\n🎉 Done! Removed ${totalRemoved} file(s).`);
}

function removeMatchingFiles(sourceDir, targetDir, label) {
  if (!fs.existsSync(sourceDir) || !fs.existsSync(targetDir)) return 0;
  const files = fs.readdirSync(sourceDir).filter((f) => f.endsWith('.md'));
  let removed = 0;
  for (const file of files) {
    const dest = path.join(targetDir, file);
    if (fs.existsSync(dest)) {
      fs.unlinkSync(dest);
      removed += 1;
    }
  }
  console.log(`✅ Removed ${removed} ${label} from ${targetDir}`);
  return removed;
}

main().catch((err) => {
  console.error('❌ Uninstall failed:', err);
  process.exit(1);
});
