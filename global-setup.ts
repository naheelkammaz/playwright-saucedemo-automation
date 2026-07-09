import { FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig): Promise<void> {
  const timestamp = new Date().toISOString();
  console.log('\n========================================================');
  console.log(`  TEST SUITE STARTED`);
  console.log(`  Timestamp : ${timestamp}`);
  console.log(`  Projects  : ${config.projects.map(p => p.name).join(', ')}`);
  console.log('========================================================\n');
}

export default globalSetup;
