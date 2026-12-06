import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {glassAttributes} from '../src/index.mjs';
test('opaque fallback is default',()=>assert.deepEqual(glassAttributes(),{class:'agu-glass','data-translucent':'false'}));
test('explicit translucency only',()=>{assert.equal(glassAttributes({translucent:true})['data-translucent'],'true');assert.throws(()=>glassAttributes({translucent:'true'}))});
test('forced colors overrides translucent specificity and blur',()=>{const s=readFileSync(new URL('../src/glass.css',import.meta.url),'utf8');assert.match(s,/@media \(forced-colors:active\)\{\.agu-glass,\.agu-glass\[data-translucent="true"\]\{background:Canvas;[^}]*backdrop-filter:none/)});
