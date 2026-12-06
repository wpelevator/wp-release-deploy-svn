import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

// The bundle leaves out the optional @wpelevator/wp-gettext package, so the
// action must never reach the translation functions or commands of
// wp-release, which would fail at run time without it.
const I18N =
	/\b(?:discoverI18nFiles|compileTranslations|extractCatalog|generatePackagePot|resolveI18nPackages|validatePotDestinations|checkI18nOptions|resolveI18nOptions|validateI18nContainment)\b|['"]i18n['"]|@wpelevator\/wp-gettext/;

test( 'the action source never reaches the translation APIs of wp-release', () => {
	const sources = readdirSync( new URL( '.', import.meta.url ) ).filter(
		( name ) => name.endsWith( '.ts' ) && ! name.endsWith( '.test.ts' )
	);

	assert.ok( sources.length > 0, 'The action has source files to check.' );

	for ( const name of sources ) {
		assert.doesNotMatch(
			readFileSync( new URL( name, import.meta.url ), 'utf8' ),
			I18N,
			`src/${ name } must not use the i18n commands or functions, which need @wpelevator/wp-gettext that the bundle leaves out.`
		);
	}
} );
