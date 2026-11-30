#!/usr/bin/env node
// @ts-check
const { execSync } = require('node:child_process');
const { resolve } = require('node:path');
const createStaged = require('@tooling/staged');

/**
 * @param {string} args
 */
function format(args) {
    const prettierBinPath = resolve(__dirname, '../../../node_modules/.bin/prettier');
    const gitignore = resolve(__dirname, '../../../.gitignore');

    // `--check` turns the command into a validation step (used by `pnpm build` / CI).
    const check = args.includes('--check');

    if (check) {
        // Prettier exits 0 when `--write` is combined with `--check`, so a check run must never write.
        args = args.replace(/--write\s*/g, '');

        const hasTarget = args.split(/\s+/).some(token => token && !token.startsWith('-'));

        if (!hasTarget) {
            args += ' ./**/*';
        }
    } else if (!args.includes('--write')) {
        args += ' --write ./**/*';
    }

    console.log(check ? 'Checking formatting with Prettier:' : 'Formatting files with Prettier:');

    try {
        execSync(
            `${prettierBinPath} --ignore-path ${gitignore} --ignore-unknown --no-error-on-unmatched-pattern --log-level=warn --cache --cache-strategy=content --cache-location=.cache/prettier ${args}`,
            {
                encoding: 'utf8',
                stdio: 'inherit',
            },
        );
    } catch {
        // Prettier already reported the offending files (or the error) on stderr.
        process.exit(1);
    }

    console.log('\n');
}

let args = process.argv.slice(2).join(' ');

if (args.includes('--staged')) {
    createStaged(stagedFiles => {
        args = args.replace('--staged', ` --write ${stagedFiles}`);

        format(args);
    });
} else {
    format(args);
}
