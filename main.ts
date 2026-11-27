// Token launch radar — the entry point.
// This file turns the sealed DefiLlama snapshot into the ranked board the judge reads. It loads the snapshot, asks the radar-2 model in lib/model.ts to score every pre-token protocol, writes board.json plus the data.js the dashboard consumes, copies the dashboard and the three screenshots into the output folder, and finishes by building dossier.json with the vendored make.fun helper. Nothing here touches the network: the only input is the snapshot file, and the only output is the output folder.
// Running it outside the grading container:
//   mkdir -p out-new && MAKEFUN_OUTPUT_DIR=out-new node main.ts --input <kit>/input/snapshot.json
// The --input flag also accepts a directory that holds snapshot.json, and when it is omitted the program looks in /input, the sealed mount.
import * as fsTools from 'node:fs';
import * as pathTools from 'node:path';
import * as urlTools from 'node:url';
import * as model from './lib/model.ts';
import * as dossier from './vendor/makefun-board.ts';
const ROOT_DIR = urlTools.fileURLToPath(new URL('.', import.meta.url));
const DOSSIER_TEXT_LIMIT = 65536;
const SHOT_LIMIT = 4;
const SHOT_BYTE_LIMIT = 524288;
const DASH_FILE_LIMIT = 400;
const DASH_BYTE_LIMIT = 4194304;
const SHOT_NAME_PATTERN = /^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/;
function flagValue(flag: string, fallback: string): string {
    const spaced = process.argv.indexOf('--' + flag);
    if (spaced >= 0 && spaced + 1 < process.argv.length) {
        return process.argv[spaced + 1] as string;
    }
    const glued = process.argv.find((item) => item.startsWith('--' + flag + '='));
    if (glued === undefined) {
        return fallback;
    }
    return glued.slice(flag.length + 3);
} // end flagValue
function abort(message: string, code: number): never {
    process.stderr.write(message + '\n');
    process.exit(code);
} // end abort
function copyPlainFiles(sourceDir: string, targetDir: string): string[] {
    if (!fsTools.existsSync(sourceDir)) {
        return [];
    }
    fsTools.mkdirSync(targetDir, { recursive: true });
    const copied: string[] = [];
    for (const entry of fsTools.readdirSync(sourceDir)) {
        if (entry.startsWith('.')) {
            continue;
        }
        const sourcePath = pathTools.join(sourceDir, entry);
        if (!fsTools.statSync(sourcePath).isFile()) {
            continue;
        }
        fsTools.copyFileSync(sourcePath, pathTools.join(targetDir, entry));
        copied.push(entry);
    }
    return copied;
} // end copyPlainFiles
const inputOption = flagValue('input', '/input');
const snapshotPath = inputOption.endsWith('.json')
    ? inputOption
    : pathTools.join(inputOption, 'snapshot.json');
if (!fsTools.existsSync(snapshotPath)) {
    abort('radar: cannot find a snapshot at ' + snapshotPath + ' — pass --input <snapshot.json|directory> or mount the sealed /input', 2);
} // end snapshot presence check
const outputDir = flagValue('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const snapshotText = fsTools.readFileSync(snapshotPath, 'utf8');
const snapshot = model.parseSnapshot(snapshotText);
const scored = model.buildRadar(snapshot);
const gateProblem = model.boardIssue(scored.board, snapshot);
if (gateProblem !== null) {
    abort('radar: the board failed the gate: ' + gateProblem, 1);
} // end gate check
fsTools.mkdirSync(outputDir, { recursive: true });
fsTools.writeFileSync(pathTools.join(outputDir, 'board.json'), JSON.stringify({ rows: scored.board }) + '\n');
fsTools.writeFileSync(pathTools.join(outputDir, 'data.js'), model.dataScript(scored.radar));
copyPlainFiles(pathTools.join(ROOT_DIR, 'dashboard'), pathTools.join(outputDir, 'dashboard'));
const shotNames = copyPlainFiles(pathTools.join(ROOT_DIR, 'screenshots'), pathTools.join(outputDir, 'screenshots'));
if (shotNames.length < 3) {
    abort('radar: only ' + shotNames.length + ' screenshot' + (shotNames.length === 1 ? '' : 's') + ' found — hand in 3: the board, a detail view and a filtered view', 1);
} // end screenshot count check
for (const shot of shotNames) {
    if (!SHOT_NAME_PATTERN.test(shot)) {
        abort('radar: bad screenshot name ' + shot + ' — use letters, digits and . _ -, 1 to 128 characters', 1);
    }
} // end screenshot name check
const dossierBytes = dossier.buildDossier(outputDir, {
    text_max_bytes: DOSSIER_TEXT_LIMIT,
    screenshots: { max: SHOT_LIMIT, max_bytes: SHOT_BYTE_LIMIT },
    dashboard: { max_files: DASH_FILE_LIMIT, max_bytes: DASH_BYTE_LIMIT },
});
fsTools.writeFileSync(pathTools.join(outputDir, 'dossier.json'), dossierBytes);
const summary = 'radar: scored ' + scored.board.length + ' rows from ' + snapshot.protocols.length + ' protocols (' + snapshot.watchlist.length + ' on the watchlist, ' + scored.radar.early_size + ' early, ' + scored.radar.live_size + ' live set aside)\n' + 'radar: wrote ' + pathTools.join(outputDir, 'board.json') + ', ' + pathTools.join(outputDir, 'data.js') + ', dashboard (3 files), screenshots (' + shotNames.length + ' images) and ' + pathTools.join(outputDir, 'dossier.json') + '\n';
process.stdout.write(summary);
