const test = require("node:test");
const assert = require("node:assert/strict");
const { attachGracefulShutdown } = require("../../server.js");

test("attachGracefulShutdown registers and detaches signal handlers cleanly", () => {
  let closed = false;
  const mockServer = {
    close(cb) {
      closed = true;
      cb();
    },
  };
  const sig = "SIGUSR2";
  const beforeCount = process.listenerCount(sig);
  const detach = attachGracefulShutdown(mockServer, [sig]);
  assert.equal(process.listenerCount(sig), beforeCount + 1);
  process.emit(sig);
  assert.equal(closed, true);
  detach();
  assert.equal(process.listenerCount(sig), beforeCount);
});
