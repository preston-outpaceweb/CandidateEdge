/**
 * Offline ambient declarations for the SST v3 (ion) runtime globals.
 *
 * This repo authors the IaC WITHOUT deploying (ADR-0003 "Scope this sprint"), so we
 * provide just enough ambient surface to keep `tsc --noEmit` green offline. The
 * component classes are intentionally loose (constructor + open index signature) —
 * they describe the SST runtime, not values we control.
 *
 * ⚠️ DELETE THIS FILE at first real deploy. Once `sst dev`/`sst deploy` runs, SST
 * generates precise global types (`.sst/platform/config.d.ts` + `sst-env.d.ts`);
 * keeping this shim alongside them would clash (duplicate `sst` namespace).
 */

/* eslint-disable @typescript-eslint/no-explicit-any */

declare global {
  /** Top-level SST config wrapper. */
  function $config(input: SstConfigInput): SstConfigInput;

  /** Ambient app context available inside `run()`. */
  const $app: {
    readonly name: string;
    readonly stage: string;
    readonly removal: 'remove' | 'retain';
    readonly providers?: Record<string, unknown>;
  };

  /** True only in the `sst dev` live-Lambda loop. */
  const $dev: boolean;

  /** Pulumi util helpers re-exported by SST (interpolate, all, jsonStringify…). */
  const $util: any;

  /** Tagged-template interpolation over Pulumi Outputs. */
  const $interpolate: (strings: TemplateStringsArray, ...values: any[]) => any;

  /** Raw Pulumi AWS provider namespace for resources SST has no component for (SFN, alarms, IAM). */
  const aws: any;

  /** SST component namespace. Classes are loose by design (authored, not deployed). */
  namespace sst {
    class Secret {
      constructor(name: string, value?: string);
      readonly value: string;
      readonly name: string;
      [key: string]: any;
    }
    class Linkable {
      constructor(name: string, args?: any);
      [key: string]: any;
    }
    namespace aws {
      class Vpc {
        constructor(name: string, args?: any);
        [key: string]: any;
      }
      class Aurora {
        constructor(name: string, args?: any);
        [key: string]: any;
      }
      class Bucket {
        constructor(name: string, args?: any);
        [key: string]: any;
      }
      class CognitoUserPool {
        constructor(name: string, args?: any);
        [key: string]: any;
      }
      class Nextjs {
        constructor(name: string, args?: any);
        [key: string]: any;
      }
      class Function {
        constructor(name: string, args?: any);
        [key: string]: any;
      }
      class ApiGatewayV2 {
        constructor(name: string, args?: any);
        [key: string]: any;
      }
      class ApiGatewayWebSocket {
        constructor(name: string, args?: any);
        [key: string]: any;
      }
      class Bus {
        constructor(name: string, args?: any);
        [key: string]: any;
      }
    }
  }
}

interface SstConfigInput {
  app: (input: { stage?: string }) => {
    name: string;
    removal: 'remove' | 'retain';
    protect?: boolean;
    home: string;
    providers?: Record<string, unknown>;
  };
  run: () => Promise<Record<string, unknown> | void> | Record<string, unknown> | void;
}

export {};
