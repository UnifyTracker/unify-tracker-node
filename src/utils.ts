export function getLogger(debugMode: boolean) {
  return {
    log: (...args: any[]): void => {
      if (debugMode) {
        console.log("[UnifyTracker]", ...args);
      }
    },
    error: (...args: any[]): void => {
      if (debugMode) {
        console.error("[UnifyTracker Error]", ...args);
      }
    },
  };
}
