import { TextDecoder, TextEncoder } from 'util';

// react-router 7 needs these globals, which jsdom does not provide.
Object.assign(globalThis, { TextDecoder, TextEncoder });
