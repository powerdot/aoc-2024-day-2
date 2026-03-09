import fs from 'fs';

function parseReports(input) {
  return input
    .trim()
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => line.trim().split(/\s+/).map(Number));
}

function getDirection(diff) {
  if (diff > 0) return 1;
  if (diff < 0) return -1;
  return 0;
}

function isStepValid(diff, expectedDirection) {
  const direction = getDirection(diff);
  const distance = Math.abs(diff);

  if (direction === 0) return false;
  if (direction !== expectedDirection) return false;
  if (distance < 1 || distance > 3) return false;

  return true;
}

function isSafeReport(report) {
  if (report.length < 2) return true;

  const firstDiff = report[1] - report[0];
  const expectedDirection = getDirection(firstDiff);

  if (!isStepValid(firstDiff, expectedDirection)) {
    return false;
  }

  for (let i = 1; i < report.length; i += 1) {
    const diff = report[i] - report[i - 1];

    if (!isStepValid(diff, expectedDirection)) {
      return false;
    }
  }

  return true;
}

function isSafeWithProblemDampener(report) {
  if (isSafeReport(report)) return true;

  for (let i = 0; i < report.length; i += 1) {
    const shortened = report.slice(0, i).concat(report.slice(i + 1));
    if (isSafeReport(shortened)) {
      return true;
    }
  }

  return false;
}

function solvePart1(input) {
  const reports = parseReports(input);
  return reports.filter(isSafeReport).length;
}

function solvePart2(input) {
  const reports = parseReports(input);
  return reports.filter(isSafeWithProblemDampener).length;
}

function main() {
  const filePath = process.argv[2] || 'input.txt';
  const part = process.argv[3] || '1';
  const input = fs.readFileSync(filePath, 'utf8');

  const answer = part === '2' ? solvePart2(input) : solvePart1(input);
  console.log(answer);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}

export {
  parseReports,
  isSafeReport,
  isSafeWithProblemDampener,
  solvePart1,
  solvePart2,
  getDirection,
  isStepValid,
};
