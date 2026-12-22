// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// The browser features the pen relies on that the test environment lacks.
window.matchMedia = window.matchMedia || (() => ({ matches: true }));
window.scrollTo = () => {};
global.ResizeObserver = global.ResizeObserver || class { observe() {} disconnect() {} };
if (!document.fonts) document.fonts = { ready: Promise.resolve() };
const { TextEncoder, TextDecoder } = require('util');
Object.assign(global, { TextEncoder, TextDecoder });
