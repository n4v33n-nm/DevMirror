const fs = require('fs');
const path = require('path');

const part1 = require('./data/part1_arrays_strings');
const part2 = require('./data/part2_pointers_search_linkedlist');
const part3 = require('./data/part3_stack_trees_heap');
const part4 = require('./data/part4_graphs_dp_greedy');

const allProblems = [...part1, ...part2, ...part3, ...part4];

console.log(`Loaded ${allProblems.length} problems.`);
if (allProblems.length !== 100) {
  throw new Error(`Expected exactly 100 problems, got ${allProblems.length}`);
}

// Validation
const titles = new Set();
const ids = new Set();
let easy = 0, med = 0, hard = 0;
let totalTestCases = 0;

allProblems.forEach((p, idx) => {
  if (p.id !== idx + 1) throw new Error(`Problem ID mismatch at index ${idx}: expected ${idx + 1}, got ${p.id}`);
  if (ids.has(p.id)) throw new Error(`Duplicate problem ID: ${p.id}`);
  ids.add(p.id);

  if (titles.has(p.title.toLowerCase())) throw new Error(`Duplicate problem title: ${p.title}`);
  titles.add(p.title.toLowerCase());

  if (p.difficulty === 'EASY') easy++;
  else if (p.difficulty === 'MEDIUM') med++;
  else if (p.difficulty === 'HARD') hard++;
  else throw new Error(`Invalid difficulty: ${p.difficulty} for ${p.title}`);

  if (!p.description || p.description.length < 15) throw new Error(`Missing or short description for ${p.title}`);
  if (!p.constraints || p.constraints.length < 5) throw new Error(`Missing constraints for ${p.title}`);
  if (!p.starterCode || !p.starterCode.includes('class Solution') && !p.starterCode.includes('class My') && !p.starterCode.includes('class MinStack') && !p.starterCode.includes('class MedianFinder')) {
    throw new Error(`Invalid starter code for ${p.title}`);
  }

  const publicCases = p.testCases.filter(tc => !tc.hidden);
  const hiddenCases = p.testCases.filter(tc => tc.hidden);

  if (publicCases.length < 3) throw new Error(`Problem ${p.title} has only ${publicCases.length} public test cases (< 3)`);
  if (hiddenCases.length < 5) throw new Error(`Problem ${p.title} has only ${hiddenCases.length} hidden test cases (< 5)`);

  totalTestCases += p.testCases.length;
});

console.log(`Validation Passed!`);
console.log(`Total Problems: ${allProblems.length}`);
console.log(`Difficulties -> Easy: ${easy}, Medium: ${med}, Hard: ${hard}`);
console.log(`Total Test Cases: ${totalTestCases}`);

// 1. Write backend/src/main/resources/problems-catalog.json
const catalogPath = path.join(__dirname, '..', 'backend', 'src', 'main', 'resources', 'problems-catalog.json');
fs.writeFileSync(catalogPath, JSON.stringify(allProblems, null, 2), 'utf-8');
console.log(`Wrote catalog to ${catalogPath}`);

// 2. Generate frontend/src/utils/starterCodeTemplates.js
const { generateStarterTemplatesJs } = require('./template_generator');
const templatesPath = path.join(__dirname, '..', 'frontend', 'src', 'utils', 'starterCodeTemplates.js');
const starterTemplatesContent = generateStarterTemplatesJs(allProblems);
fs.writeFileSync(templatesPath, starterTemplatesContent, 'utf-8');
console.log(`Wrote starter templates to ${templatesPath}`);

// 3. Generate database/seed.sql
const { generateSeedSql } = require('./sql_generator');
const seedSqlPath = path.join(__dirname, '..', 'database', 'seed.sql');
const seedSqlContent = generateSeedSql(allProblems);
fs.writeFileSync(seedSqlPath, seedSqlContent, 'utf-8');
console.log(`Wrote database seed SQL to ${seedSqlPath}`);
