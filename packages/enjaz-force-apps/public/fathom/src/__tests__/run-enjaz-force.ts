import { spawn } from 'child_process';
import { delimiter, join } from 'path';

type EnjazForceCliError = {
  code: string;
  message: string;
  hint?: string;
  details?: unknown;
};

export type EnjazForceCliResult =
  | { ok: true; data: unknown }
  | { ok: false; error: EnjazForceCliError };

function withoutProjectBinaries(pathValue: string) {
  return pathValue
    .split(delimiter)
    .filter(
      (entry) =>
        entry !== process.env.BERRY_BIN_FOLDER &&
        !entry.endsWith(join('node_modules', '.bin')),
    )
    .join(delimiter);
}

export function runEnjazForce(cliArguments: string[]): Promise<EnjazForceCliResult> {
  const executable = process.env.ENJAZ_FORCE_CLI ?? 'enjaz-force';

  return new Promise((resolve, reject) => {
    const child = spawn(executable, [...cliArguments, '--json'], {
      env: {
        ...process.env,
        PATH: withoutProjectBinaries(process.env.PATH ?? ''),
      },
      stdio: ['ignore', 'pipe', 'inherit'],
    });
    let stdout = '';

    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (chunk: string) => {
      stdout += chunk;
    });

    child.on('error', (error: NodeJS.ErrnoException) => {
      if (error.code !== 'ENOENT') {
        reject(error);

        return;
      }

      reject(
        new Error(
          `${executable} was not found. Install the ENJAZ FORCE CLI globally, or set ENJAZ_FORCE_CLI to its path.`,
        ),
      );
    });

    child.on('close', (exitCode) => {
      try {
        resolve(JSON.parse(stdout));
      } catch {
        reject(
          new Error(
            `${executable} ${cliArguments.join(' ')} exited with code ${exitCode} without a JSON result. ` +
              'Check that it is the ENJAZ FORCE CLI (enjaz-force --version), or set ENJAZ_FORCE_CLI to its path.',
          ),
        );
      }
    });
  });
}
