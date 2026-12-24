import test from 'node:test';
import assert from 'node:assert/strict';
import {reconcileOrder,movePublisher} from '../js/dispatches-publisher-order.js';
test('saved order survives new and removed publishers',()=>assert.deepEqual(reconcileOrder(['A','B','C'],['B','obsolete','B']),['B','A','C']));
test('default order when saved data is invalid',()=>assert.deepEqual(reconcileOrder(['A','B'],{}),['A','B']));
test('move up, move down, and move to front',()=>{assert.deepEqual(movePublisher(['A','B','C'],2,0),['C','A','B']);assert.deepEqual(movePublisher(['A','B','C'],0,1),['B','A','C']);assert.deepEqual(movePublisher(['A','B','C'],1,2),['A','C','B']);});
test('out-of-range moves are ignored',()=>assert.deepEqual(movePublisher(['A','B'],-1,1),['A','B']));
