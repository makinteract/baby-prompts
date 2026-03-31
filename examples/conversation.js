import {
  getPrompt,
  invoke,
  withPreviousResponse,
  outputText,
  promptChain,
} from '../index.js';
// } from 'baby-prompts';

// Get the prompt function with custom options
const prompt = getPrompt();

// Basic usage
const res = await prompt('My name is Jon Snow.').pipe(invoke);

// Simple prompt
await prompt('What is my name?')
  .pipe(withPreviousResponse(res))
  .pipe(invoke)
  .pipe(outputText)
  .pipe(console.log); // "Jon Snow"

// Chained prompts
await promptChain(
  prompt('What is my name?').pipe(withPreviousResponse(res)),
  prompt('Add an emoji to my name.'),
)
  .pipe(outputText)
  .pipe(console.log); // "Jon Snow 🐺"
