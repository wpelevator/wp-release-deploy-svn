import { build } from 'esbuild';

// Bundle the action and its dependencies into a single file for the GitHub Actions Node.js runtime.
await build( {
	entryPoints: [ 'src/run.ts' ],
	// Bundle the package export selected by this action's declared dependency.
	outfile: 'dist/index.js',
	bundle: true,
	// wp-release imports its optional translations peer dependency only for
	// the i18n commands, which the action doesn't run, so leave it out.
	external: [ '@wpelevator/wp-gettext', '@wpelevator/wp-gettext/*' ],
	platform: 'node',
	target: 'node24',
	format: 'esm',
	// Let bundled CommonJS dependencies require Node.js built-in modules.
	banner: {
		js: "import { createRequire } from 'node:module'; const require = createRequire( import.meta.url );",
	},
	legalComments: 'linked',
	logLevel: 'info',
} );
