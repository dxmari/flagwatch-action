const { execSync } = require('child_process');
const core = require('@actions/core');

try {
  const config = core.getInput('config');
  const ignore = core.getInput('ignore');
  let command = 'npx flagwatch --ci';
  
  if (config) {
    command += ` --config ${config}`;
  }
  
  if (ignore) {
    const ignorePatterns = ignore.split(' ').filter(p => p.trim());
    for (const pattern of ignorePatterns) {
      command += ` --ignore ${pattern}`;
    }
  }
  
  execSync(command, { stdio: 'inherit' });
} catch (error) {
  core.setFailed(error.message);
  process.exit(1);
}

