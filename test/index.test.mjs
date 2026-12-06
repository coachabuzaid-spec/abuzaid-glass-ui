import test from 'node:test';import assert from 'node:assert/strict';
import {glassAttributes,glassClass} from '../src/index.mjs';import {readFileSync} from 'node:fs';
test('opaque default',()=>assert.deepEqual(glassAttributes(),{class:glassClass,'data-translucent':'false'}));
test('explicit opt-in',()=>assert.equal(glassAttributes({translucent:true})['data-translucent'],'true'));
test('invalid option rejected',()=>assert.throws(()=>glassAttributes({translucent:'yes'})));
test('CSS declares accessibility fallbacks',()=>{const css=readFileSync(new URL('../src/glass.css',import.meta.url),'utf8');for(const s of ['prefers-reduced-transparency','prefers-contrast','forced-colors','focus-visible','@supports'])assert.ok(css.includes(s))});
