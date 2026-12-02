'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { createNavigationState, resolveActiveTarget } = require('../nav-state.js');

test('holds the selected destination while scroll spy reports intermediate sections', () => {
  const changes = [];
  const state = createNavigationState('work', target => changes.push(target));

  const operation = state.select('about');
  assert.equal(state.observe('skills'), false);
  assert.equal(state.active, 'about');
  assert.equal(state.complete(operation), true);
  assert.equal(state.active, 'about');
  assert.deepEqual(changes, ['about']);
});

test('new selection supersedes stale completion from the previous scroll', () => {
  const changes = [];
  const state = createNavigationState('work', target => changes.push(target));

  const first = state.select('about');
  const second = state.select('contact');

  assert.equal(state.complete(first), false);
  assert.equal(state.active, 'contact');
  assert.equal(state.complete(second), true);
  assert.deepEqual(changes, ['about', 'contact']);
});

test('manual scroll interruption releases the lock and restores scroll spy updates', () => {
  const changes = [];
  const state = createNavigationState('work', target => changes.push(target));

  state.select('contact');
  assert.equal(state.interrupt('experience'), true);
  assert.equal(state.active, 'experience');
  assert.equal(state.observe('about'), true);
  assert.equal(state.active, 'about');
  assert.deepEqual(changes, ['contact', 'experience', 'about']);
});

test('redundant active updates do not trigger another indicator update', () => {
  const changes = [];
  const state = createNavigationState('work', target => changes.push(target));

  state.observe('work');
  state.select('work');
  assert.deepEqual(changes, []);
});

test('uses directional hysteresis consistently near section boundaries', () => {
  const sections = [
    {navTarget:'work',top:-420},
    {navTarget:'skills',top:270},
    {navTarget:'experience',top:1100}
  ];
  const viewport = {scrollY:500,maxScroll:2000,viewportHeight:800,hysteresisPx:18};

  assert.equal(resolveActiveTarget(sections,{...viewport,direction:1}),'work');
  assert.equal(resolveActiveTarget(sections,{...viewport,direction:-1}),'skills');
});

test('keeps the first and final navigation sections active at scroll limits', () => {
  const sections = [
    {navTarget:'home',top:0},
    {navTarget:'work',top:-1000},
    {navTarget:'contact',top:-200}
  ];

  assert.equal(resolveActiveTarget(sections,{scrollY:0,maxScroll:1200,viewportHeight:800,direction:1}),'home');
  assert.equal(resolveActiveTarget(sections,{scrollY:1198,maxScroll:1200,viewportHeight:800,direction:-1}),'contact');
});

test('publishes the navigation state API for the browser build', () => {
  const window = {};
  vm.runInNewContext(fs.readFileSync(require.resolve('../nav-state.js'),'utf8'),{window});
  assert.equal(typeof window.NavigationState.createNavigationState,'function');
  assert.equal(typeof window.NavigationState.resolveActiveTarget,'function');
});
