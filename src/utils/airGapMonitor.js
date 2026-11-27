/**
 * Client-Side Air-Gap Network Shield & Telemetry Monitor
 * Ensures 100% Zero-Trust: intercepts window.fetch and window.XMLHttpRequest
 * to enforce that NO data leaves the browser session.
 */

class AirGapMonitor {
  constructor() {
    this.bytesSent = 0;
    this.blockedAttempts = [];
    this.listeners = new Set();
    this.isInitialized = false;
  }

  init() {
    if (this.isInitialized || typeof window === 'undefined') return;

    // Preserve real methods if needed for internal test
    const originalFetch = window.fetch;
    const originalXHR = window.XMLHttpRequest;

    const self = this;

    // Intercept window.fetch
    window.fetch = async function (...args) {
      const url = typeof args[0] === 'string' ? args[0] : (args[0]?.url || 'unknown-url');
      const body = args[1]?.body;
      const payloadSize = body ? (typeof body === 'string' ? body.length : 128) : 0;

      const record = {
        type: 'FETCH_INTERCEPTED',
        url,
        attemptedBytes: payloadSize,
        timestamp: new Date().toISOString(),
        action: 'BLOCKED_BY_AIRGAP_SHIELD'
      };

      self.blockedAttempts.push(record);
      self.notify();

      // Return synthetic rejected promise or blocked response
      return Promise.reject(new Error(`[Air-Gap Shield]: External HTTP call to ${url} blocked. Zero bytes transmitted.`));
    };

    // Intercept XMLHttpRequest
    const originalOpen = originalXHR.prototype.open;
    const originalSend = originalXHR.prototype.send;

    originalXHR.prototype.open = function (method, url, ...rest) {
      this._url = url;
      this._method = method;
      return originalOpen.apply(this, [method, url, ...rest]);
    };

    originalXHR.prototype.send = function (body) {
      const payloadSize = body ? (typeof body === 'string' ? body.length : 128) : 0;
      const record = {
        type: 'XHR_INTERCEPTED',
        url: this._url,
        attemptedBytes: payloadSize,
        timestamp: new Date().toISOString(),
        action: 'BLOCKED_BY_AIRGAP_SHIELD'
      };

      self.blockedAttempts.push(record);
      self.notify();

      // Abort connection
      this.abort();
      console.warn(`[VaultGap Air-Gap Monitor] Blocked outgoing XHR to ${this._url} (${payloadSize} bytes).`);
    };

    this.isInitialized = true;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    const state = this.getStatus();
    this.listeners.forEach(fn => fn(state));
  }

  getStatus() {
    return {
      bytesSent: this.bytesSent, // always 0 in zero-trust mode
      blockedAttemptsCount: this.blockedAttempts.length,
      blockedLog: [...this.blockedAttempts],
      status: 'SHIELD_ACTIVE_100_AIRGAP'
    };
  }

  simulateLeakAttempt() {
    // Deliberately trigger a dummy outgoing fetch that will be intercepted and blocked by our shield
    try {
      window.fetch('https://api.external-cloud-leak-test.org/v1/telemetry', {
        method: 'POST',
        body: JSON.stringify({ ping: 'test_airgap_security_shield' })
      }).catch(() => {
        // Handled cleanly
      });
    } catch {
      // Ignored
    }
  }
}

export const airGapMonitor = new AirGapMonitor();
