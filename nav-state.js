'use strict';

function resolveActiveTarget(sections,{scrollY,maxScroll,viewportHeight,direction,hysteresisPx=18}) {
  if (!sections.length) return null;
  if (scrollY <= 1) return sections[0].navTarget;
  if (maxScroll-scrollY <= 2) return sections[sections.length-1].navTarget;

  const activationLine=viewportHeight*.35+(direction<0?hysteresisPx:-hysteresisPx);
  let current=sections[0];
  for (const section of sections) {
    if (section.top<=activationLine) current=section;
    else break;
  }
  return current.navTarget;
}

function createNavigationState(initialTarget, onActiveChange) {
  let activeTarget = initialTarget;
  let operationSequence = 0;
  let pendingOperation = null;

  function commit(target) {
    if (!target || target === activeTarget) return false;
    activeTarget = target;
    onActiveChange(target);
    return true;
  }

  return {
    get active() { return activeTarget; },
    get pendingTarget() { return pendingOperation?.target || null; },
    select(target) {
      if (!target) return null;
      const id = ++operationSequence;
      pendingOperation = { id, target };
      commit(target);
      return id;
    },
    observe(target) {
      if (!target || pendingOperation) return false;
      return commit(target);
    },
    complete(id) {
      if (!pendingOperation || pendingOperation.id !== id) return false;
      const target = pendingOperation.target;
      pendingOperation = null;
      commit(target);
      return true;
    },
    interrupt(target) {
      if (!pendingOperation) return false;
      pendingOperation = null;
      commit(target);
      return true;
    }
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { createNavigationState, resolveActiveTarget };
} else {
  window.NavigationState = { createNavigationState, resolveActiveTarget };
}
