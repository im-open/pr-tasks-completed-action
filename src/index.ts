import * as core from '@actions/core';
import * as github from '@actions/github';
import getTasks, { DEFAULT_PATTERN } from './tasks';

const RESULT_OUTPUT_NAME = 'result';
const patternInput = core.getInput('pattern');
const bodyInput = core.getInput('body');

export default function run() {
  if (!patternInput) throw new TypeError('Pattern cannot be empty');
  const pattern = new RegExp(patternInput || DEFAULT_PATTERN, 'gm');

  const body = bodyInput || github.context.payload.pull_request?.body;
  const tasks = getTasks(pattern, body);

  const completedCount = tasks.filter(({ checked }) => checked).length;
  const incomplete = tasks.filter(({ checked }) => !checked);

  core.setOutput(RESULT_OUTPUT_NAME, !incomplete.length);
  core.setOutput('completed-count', completedCount);
  core.setOutput('incomplete-count', incomplete.length);
  core.setOutput('tasks', tasks);

  if (!tasks.length) {
    core.info('No tasks found.');
    return;
  }

  if (!incomplete.length) {
    core.info(`All [${completedCount}] tasks completed.`);
    return;
  }

  core.setFailed(`[${incomplete.length}] tasks out of [${tasks.length}] are incomplete!`);
  core.info(incomplete.map(task => `- ${task.name}`).join('\n'));
}

try {
  run();
} catch (error: unknown) {
  if (error instanceof Error) core.setFailed(error.message);
  throw error;
}
