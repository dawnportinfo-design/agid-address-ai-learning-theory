const fs = require('node:fs');

const taxonomy = JSON.parse(fs.readFileSync('specs/task-taxonomy.json', 'utf8'));

if (taxonomy.schemaVersion !== 'address-ai-task-taxonomy-v0.1') {
  throw new Error('Unexpected task taxonomy schema version.');
}

const required = new Set([
  'address-parsing',
  'normalization',
  'translation',
  'completion',
  'validation',
  'geocoding',
  'delivery-optimization',
  'llm-assistant',
]);

for (const task of taxonomy.tasks) {
  required.delete(task.id);
  if (!task.title || !Array.isArray(task.output) || task.output.length === 0) {
    throw new Error(`Incomplete task entry: ${JSON.stringify(task)}`);
  }
}

if (required.size > 0) {
  throw new Error(`Missing task(s): ${Array.from(required).join(', ')}`);
}

console.log(`Verified ${taxonomy.tasks.length} address AI task(s).`);

