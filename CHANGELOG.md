# Changelog

## [7.0.0](https://github.com/telicent-oss/telicent-ds/compare/v6.2.3...v7.0.0) (2026-12-16)


### ⚠ BREAKING CHANGES

* **auth:** apps need @telicent-oss/fe-auth-lib 3.0.0. Removed exports: Callback, AuthRedirectUri, isAuthRedirect, AuthModal, withSessionHandling, AuthEvent, broadcastAuthEvent, onAuthEvent, setupOAuthEventListeners and AuthContext. AuthProvider needs new props: client, httpClient, queryClient and navigateHome. useAuth() now returns status, user, error and signOut only; login, logout, api, authClient and loading are gone. createRequestApi takes only a base URL and has no withSessionHandling. See src/utils/authorize-flow/INTEGRATION_GUIDE.md for the new wiring.

### Features

* **auth:** let AuthProvider own login with fe-auth-lib 3 (TC-824) ([#617](https://github.com/telicent-oss/telicent-ds/issues/617)) ([e187e78](https://github.com/telicent-oss/telicent-ds/commit/e187e78b15c5b2c33de29d76d25f84492e665d0e))


### Bug Fixes

* **theme:** use shared grey page background for GeoGreen (LAB-224) ([#614](https://github.com/telicent-oss/telicent-ds/issues/614)) ([b226ed8](https://github.com/telicent-oss/telicent-ds/commit/b226ed8bf58cb89218a81fb1c91180a323784e84))

## [6.2.3](https://github.com/telicent-oss/telicent-ds/compare/v6.2.2...v6.2.3) (2026-12-03)


### Bug Fixes

* drop react-router-dom runtime dependency (CVE-2026-139998) ([#608](https://github.com/telicent-oss/telicent-ds/issues/608)) ([1f83755](https://github.com/telicent-oss/telicent-ds/commit/1f83755bddcfb48a1b775eb3cdf4164a5ddc021f))

## [6.2.2](https://github.com/telicent-oss/telicent-ds/compare/v6.2.1...v6.2.2) (2026-11-17)


### Bug Fixes

* keep status and text body for non-JSON responses in withSessionHandling ([#605](https://github.com/telicent-oss/telicent-ds/issues/605)) ([3f6d9c1](https://github.com/telicent-oss/telicent-ds/commit/3f6d9c1815acc639ab940983f132b543ae18aaa4))

## [6.2.1](https://github.com/telicent-oss/telicent-ds/compare/v6.2.0...v6.2.1) (2026-11-16)


### Bug Fixes

* **map:** show raster layer attribution and start map credits expanded ([#603](https://github.com/telicent-oss/telicent-ds/issues/603)) ([9010aa9](https://github.com/telicent-oss/telicent-ds/commit/9010aa9f7bae27b36c05dedfe698ead83a1c0df3))

## [6.2.0](https://github.com/telicent-oss/telicent-ds/compare/v6.1.1...v6.2.0) (2026-11-06)


### Features

* add appLoader Vite plugin for the pre-React loading screen ([#600](https://github.com/telicent-oss/telicent-ds/issues/600)) ([fc7c14d](https://github.com/telicent-oss/telicent-ds/commit/fc7c14d3427280f6a2b874fdb87082880ecf621f))

## [6.1.1](https://github.com/telicent-oss/telicent-ds/compare/v6.1.0...v6.1.1) (2026-10-30)


### Bug Fixes

* **deps:** move Font Awesome to v7 ([#597](https://github.com/telicent-oss/telicent-ds/issues/597)) ([a881922](https://github.com/telicent-oss/telicent-ds/commit/a88192200498c396f0c417f330834a435c97481e))

## [6.1.0](https://github.com/telicent-oss/telicent-ds/compare/v6.0.0...v6.1.0) (2026-10-29)


### Features

* **data-display:** load more pages incrementally in EntityList ([#595](https://github.com/telicent-oss/telicent-ds/issues/595)) ([f99ddf9](https://github.com/telicent-oss/telicent-ds/commit/f99ddf93f37e4ee1864e894d76a759c8b10c540a))
* **utils:** PreferredLabelCache.lookup and acronym-safe derived names ([#594](https://github.com/telicent-oss/telicent-ds/issues/594)) ([a6a1666](https://github.com/telicent-oss/telicent-ds/commit/a6a16664d649400678803ef4e6246fefa855be6f))

## [6.0.0](https://github.com/telicent-oss/telicent-ds/compare/v5.0.1...v6.0.0) (2026-10-27)


### ⚠ BREAKING CHANGES

* **deps:** exported zod schemas (AppSwitchLibrarySchema, UIThemeSchema, ENCODE_SEARCH_PARAMS_MODES_Schema) and parseOrThrowWithInput are now zod 4 types. Apps must use zod 4 to compose them; embedding them in a zod 3 schema throws "def.type._parseSync is not a function" at parse time. Validation messages change wording (e.g. "Required" -> "Invalid input: expected string, received undefined").

### Miscellaneous Chores

* **deps:** upgrade zod to v4 and vite-plugin-dts to v4 ([#590](https://github.com/telicent-oss/telicent-ds/issues/590)) ([5dab223](https://github.com/telicent-oss/telicent-ds/commit/5dab22301802cc7c7e5243d3afb94407c68269db))

## [5.0.1](https://github.com/telicent-oss/telicent-ds/compare/v5.0.0...v5.0.1) (2026-10-23)


### Bug Fixes

* **theme, map:** Map panel light theme + MapPanel composite ([#582](https://github.com/telicent-oss/telicent-ds/issues/582)) ([697821a](https://github.com/telicent-oss/telicent-ds/commit/697821a4de5c8e4c4b7fb8535866b7d7f02a42cd))

## [5.0.0](https://github.com/telicent-oss/telicent-ds/compare/v4.4.2...v5.0.0) (2026-10-21)


### ⚠ BREAKING CHANGES

* Drawer and DrawerProps now name the controlled side sheet. Import InsetDrawer and InsetDrawerProps for the map inset panel.

### Features

* **data-display:** add EntityList — navigational list of entities ([#580](https://github.com/telicent-oss/telicent-ds/issues/580)) ([32a1cc1](https://github.com/telicent-oss/telicent-ds/commit/32a1cc1e1ec10bfac0409707efa966fb62f396c3))
* port MUI Drawer and Badge, remove deprecated APIs ([#578](https://github.com/telicent-oss/telicent-ds/issues/578)) ([239e172](https://github.com/telicent-oss/telicent-ds/commit/239e172cde83b11c2770752674cb561eb43c45ac))

## [4.4.2](https://github.com/telicent-oss/telicent-ds/compare/v4.4.1...v4.4.2) (2026-10-14)


### Bug Fixes

* **packaging:** split MUI X deps into opt-in sub-path exports ([#575](https://github.com/telicent-oss/telicent-ds/issues/575)) ([54600b7](https://github.com/telicent-oss/telicent-ds/commit/54600b708ece48216668d4328b72348233eb02f8))
* **theme:** drop hardcoded dark Paper overrides that broke light theme ([#577](https://github.com/telicent-oss/telicent-ds/issues/577)) ([723ef20](https://github.com/telicent-oss/telicent-ds/commit/723ef206305e5ebf2188f7eeec0dfbab1d302843))

## [4.4.1](https://github.com/telicent-oss/telicent-ds/compare/v4.4.0...v4.4.1) (2026-10-13)


### Bug Fixes

* **data-grid:** tolerate missing outer ThemeProvider ([#573](https://github.com/telicent-oss/telicent-ds/issues/573)) ([17726ee](https://github.com/telicent-oss/telicent-ds/commit/17726eee827e783d48996ad6674bca0dc8da3134))

## [4.4.0](https://github.com/telicent-oss/telicent-ds/compare/v4.3.0...v4.4.0) (2026-10-12)


### Features

* close MUI direct-import gap (part 3) ([#571](https://github.com/telicent-oss/telicent-ds/issues/571)) ([812d975](https://github.com/telicent-oss/telicent-ds/commit/812d975f2bac1b59b28106d8e7faa73bf640c841))
* **theme, inputs:** port the pill-group treatment ([#569](https://github.com/telicent-oss/telicent-ds/issues/569)) ([49d2b6d](https://github.com/telicent-oss/telicent-ds/commit/49d2b6d930f33ac6c88a5d77a7dd400e3865329a))

## [4.3.0](https://github.com/telicent-oss/telicent-ds/compare/v4.2.0...v4.3.0) (2026-10-07)


### Features

* **a11y, palette, stories:** dark-mode contrast fixes, hex ramps, App Shell showcase ([#563](https://github.com/telicent-oss/telicent-ds/issues/563)) ([d4b97e0](https://github.com/telicent-oss/telicent-ds/commit/d4b97e0904926abb696e0faf958810a7503583a3))
* **a11y:** headless test-runner + jest-html-reporters + baseline doc ([#565](https://github.com/telicent-oss/telicent-ds/issues/565)) ([ec00c38](https://github.com/telicent-oss/telicent-ds/commit/ec00c38f48a2e6d7cfebcc6dc3f564b5e3c010a7))
* close MUI direct-import gap (part 2) + port Accordion trio ([#562](https://github.com/telicent-oss/telicent-ds/issues/562)) ([21eed67](https://github.com/telicent-oss/telicent-ds/commit/21eed676c5493829900623760ddd9a43530eeb95))
* **skill:** opt-in telicent-ds Claude skill + packaged llms.txt manifest ([#507](https://github.com/telicent-oss/telicent-ds/issues/507)) ([1f70656](https://github.com/telicent-oss/telicent-ds/commit/1f7065618372600f4c3d39af5c5fb64941233392))

## [4.2.0](https://github.com/telicent-oss/telicent-ds/compare/v4.1.0...v4.2.0) (2026-09-25)


### Features

* **AppSwitch:** support optional theme-aware icons ([#559](https://github.com/telicent-oss/telicent-ds/issues/559)) ([fcfe0dd](https://github.com/telicent-oss/telicent-ds/commit/fcfe0dd079e9cd840d5403283f9afb9976d236a3))

## [4.1.0](https://github.com/telicent-oss/telicent-ds/compare/v4.0.0...v4.1.0) (2026-09-24)


### Features

* close MUI direct-import gap (part 1) ([#558](https://github.com/telicent-oss/telicent-ds/issues/558)) ([ccb7458](https://github.com/telicent-oss/telicent-ds/commit/ccb7458f857eb855bd5dbf867e6cefb668848763))
* port MUI Tabs with derived accessibility ids ([#552](https://github.com/telicent-oss/telicent-ds/issues/552)) ([4228212](https://github.com/telicent-oss/telicent-ds/commit/42282128327f8d02304dae146d80f595daabfbc4))

## [4.0.0](https://github.com/telicent-oss/telicent-ds/compare/v3.7.0...v4.0.0) (2026-09-09)


### ⚠ BREAKING CHANGES

* the following public exports are removed — BasicMap, FeatureMap, MapCanvas, MapCanvasProps, MapProvider, useMap, MapCanvasProvider, useMapCanvasContext, MapBoxSourceSchema, MapCanvasState, LayerSelector, LayerSelectorInsetInMap, LayerOption, ButtonZoomIn, ButtonZoomOut, MapToggleButtonPresentational. Consumers must migrate to Map v2 (BasicMapV2, LayerSelectorV2, etc.).

### Miscellaneous Chores

* remove Map v1 and maplibre-gl/react-map-gl (CVE fix) ([#553](https://github.com/telicent-oss/telicent-ds/issues/553)) ([76b6abe](https://github.com/telicent-oss/telicent-ds/commit/76b6abe618db21b947af131876dad0c27fce1230))

## [3.7.0](https://github.com/telicent-oss/telicent-ds/compare/v3.6.1...v3.7.0) (2026-09-02)


### Features

* wrap notistack SnackbarProvider + opinionated severity palette (TELFE-1686) ([#540](https://github.com/telicent-oss/telicent-ds/issues/540)) ([0757200](https://github.com/telicent-oss/telicent-ds/commit/0757200830ba9137a36fe60cfd7a39c2bed8a0d7))


### Bug Fixes

* **theme:** fix ExtendedTheme type ([#525](https://github.com/telicent-oss/telicent-ds/issues/525)) ([5df0069](https://github.com/telicent-oss/telicent-ds/commit/5df00695a101a963db095fea14707237d60de513))

## [3.6.1](https://github.com/telicent-oss/telicent-ds/compare/v3.6.0...v3.6.1) (2026-08-24)


### Bug Fixes

* emit CJS interop for externalised MUI defaults in UMD build ([#538](https://github.com/telicent-oss/telicent-ds/issues/538)) ([aed77cc](https://github.com/telicent-oss/telicent-ds/commit/aed77cc0f1e432818c9a07a1a4bd1282c1e938ce))

## [3.6.0](https://github.com/telicent-oss/telicent-ds/compare/v3.5.0...v3.6.0) (2026-08-21)


### Features

* add QuestionIcon to data-display icons ([#535](https://github.com/telicent-oss/telicent-ds/issues/535)) ([e8cb48f](https://github.com/telicent-oss/telicent-ds/commit/e8cb48f266d05583c85d7c5de10d3348a479b935))
* **map:** add feature hover events to BasicMap + Menu Fragment warning fix ([#536](https://github.com/telicent-oss/telicent-ds/issues/536)) ([8477b45](https://github.com/telicent-oss/telicent-ds/commit/8477b45d8dd2c5508403f3b3fb30e59d3dee72a9))


### Bug Fixes

* externalise MUI and Emotion to peerDependencies ([#532](https://github.com/telicent-oss/telicent-ds/issues/532)) ([7b484bb](https://github.com/telicent-oss/telicent-ds/commit/7b484bbb2e5e397cb37fdfae5506da3b50b3e42a))

## [3.5.0](https://github.com/telicent-oss/telicent-ds/compare/v3.4.1...v3.5.0) (2026-08-11)


### Features

* **a11y:** add Storybook a11y addon with WCAG 2.2 AA policy ([#522](https://github.com/telicent-oss/telicent-ds/issues/522)) ([a0dbfaa](https://github.com/telicent-oss/telicent-ds/commit/a0dbfaa7edca5606a8ed5b6871724b9d20240c1c))
* add AppInfo and ConfirmDialog components ([#528](https://github.com/telicent-oss/telicent-ds/issues/528)) ([b1a02aa](https://github.com/telicent-oss/telicent-ds/commit/b1a02aa77b7355def4242e30d1bf3f3873962f4b))


### Bug Fixes

* **auth:** move auth state to zustand; single-flight login; consume-once callbacks ([121c5f0](https://github.com/telicent-oss/telicent-ds/commit/121c5f060947e0e0b8a197edd284f0661b51f08c))

## [3.4.1](https://github.com/telicent-oss/telicent-ds/compare/v3.4.0...v3.4.1) (2026-07-24)


### Bug Fixes

* **select:** support per-option disabled flag ([#520](https://github.com/telicent-oss/telicent-ds/issues/520)) ([7146ded](https://github.com/telicent-oss/telicent-ds/commit/7146ded2036f0b80b0e1402c6b29bdc68b569344))

## [3.4.0](https://github.com/telicent-oss/telicent-ds/compare/v3.3.0...v3.4.0) (2026-07-23)


### Features

* **theme:** add GeoGreen theme ([#513](https://github.com/telicent-oss/telicent-ds/issues/513)) ([95a866a](https://github.com/telicent-oss/telicent-ds/commit/95a866a2957a0ad8edffa05daa64e0fda3d68a14))


### Bug Fixes

* **auth:** uppercase HTTP method to fix broken PATCH + add CogIcon ([#519](https://github.com/telicent-oss/telicent-ds/issues/519)) ([a03fe11](https://github.com/telicent-oss/telicent-ds/commit/a03fe113352dbcaa2b000827fc3d875c79d3d3e2))

## [3.3.0](https://github.com/telicent-oss/telicent-ds/compare/v3.2.0...v3.3.0) (2026-07-17)


### Features

* icon size color stories ([#515](https://github.com/telicent-oss/telicent-ds/issues/515)) ([b0fcfbe](https://github.com/telicent-oss/telicent-ds/commit/b0fcfbe9984d06aa042c6d59deb115b1f4a8c29a))

## [3.2.0](https://github.com/telicent-oss/telicent-ds/compare/v3.1.0...v3.2.0) (2026-07-10)


### Features

* select changes & mui reexports ([#511](https://github.com/telicent-oss/telicent-ds/issues/511)) ([eb4f8b4](https://github.com/telicent-oss/telicent-ds/commit/eb4f8b44f25dad40f9c5834d84f749d07e290132))

## [3.1.0](https://github.com/telicent-oss/telicent-ds/compare/v3.0.1...v3.1.0) (2026-07-06)


### Features

* theme colour refactor, Select footer slot, optional UserProfile fullName ([#506](https://github.com/telicent-oss/telicent-ds/issues/506)) ([fede070](https://github.com/telicent-oss/telicent-ds/commit/fede070f63da10d034198dd0b4a4e5b3335f9aac))

## [3.0.1](https://github.com/telicent-oss/telicent-ds/compare/v3.0.0...v3.0.1) (2026-06-16)


### Bug Fixes

* preserve body and headers on 401 retry in withSessionHandling ([#502](https://github.com/telicent-oss/telicent-ds/issues/502)) ([f902545](https://github.com/telicent-oss/telicent-ds/commit/f902545c312599859a459a19f370e5d4df517156))

## [3.0.0](https://github.com/telicent-oss/telicent-ds/compare/v2.1.1...v3.0.0) (2026-05-22)


### ⚠ BREAKING CHANGES

* @telicent-oss/ds now requires React 19; React 18 is no longer supported.

### Features

* require React 19 ([#498](https://github.com/telicent-oss/telicent-ds/issues/498)) ([0b47859](https://github.com/telicent-oss/telicent-ds/commit/0b478599e28594e9122734b848d0618c7cddac29))

## [2.1.1](https://github.com/telicent-oss/telicent-ds/compare/v2.1.0...v2.1.1) (2026-05-19)


### Bug Fixes

* purge old components ([#495](https://github.com/telicent-oss/telicent-ds/issues/495)) ([bcbf801](https://github.com/telicent-oss/telicent-ds/commit/bcbf8018d91561ebc25ba8045a84d3400eb141f9))

## [2.1.0](https://github.com/telicent-oss/telicent-ds/compare/v2.0.1...v2.1.0) (2026-05-11)


### Features

* add typography to tokens, updated the export and theme ([#489](https://github.com/telicent-oss/telicent-ds/issues/489)) ([9c74fe7](https://github.com/telicent-oss/telicent-ds/commit/9c74fe7e20fda3f3c387f034165032181a22539f))

## [2.0.1](https://github.com/telicent-oss/telicent-ds/compare/v2.0.0...v2.0.1) (2026-04-17)


### Bug Fixes

* depracate old components ([#485](https://github.com/telicent-oss/telicent-ds/issues/485)) ([800a3f9](https://github.com/telicent-oss/telicent-ds/commit/800a3f911cc58d88d7ff9bf653a6b11cb014904f))

## [2.0.0](https://github.com/telicent-oss/telicent-ds/compare/v1.7.6...v2.0.0) (2026-04-01)


### ⚠ BREAKING CHANGES

* add tertiary button and update buttons api ([#476](https://github.com/telicent-oss/telicent-ds/issues/476))

### Features

* add tertiary button and update buttons api ([#476](https://github.com/telicent-oss/telicent-ds/issues/476)) ([d61bb7b](https://github.com/telicent-oss/telicent-ds/commit/d61bb7ba634e907f5a18844ffc2070656d71a571))

## [1.7.6](https://github.com/telicent-oss/telicent-ds/compare/v1.7.5...v1.7.6) (2026-03-13)


### Bug Fixes

* app bar changes ([#470](https://github.com/telicent-oss/telicent-ds/issues/470)) ([a3368d1](https://github.com/telicent-oss/telicent-ds/commit/a3368d14a50b6c7cb4cb699843171dbe62812f3f))

## [1.7.5](https://github.com/telicent-oss/telicent-ds/compare/v1.7.4...v1.7.5) (2026-03-10)


### Bug Fixes

* add missing components to the ds  ([#468](https://github.com/telicent-oss/telicent-ds/issues/468)) ([9500085](https://github.com/telicent-oss/telicent-ds/commit/95000857a528251bc5f596edcf0cffee7bc7b34c))
* preload icons ([#467](https://github.com/telicent-oss/telicent-ds/issues/467)) ([b8b32f9](https://github.com/telicent-oss/telicent-ds/commit/b8b32f983ec2a24227b172a5f9753d3b30bf9da9))

## [1.7.4](https://github.com/telicent-oss/telicent-ds/compare/v1.7.3...v1.7.4) (2026-03-04)


### Bug Fixes

* bg color of floating panel ([#464](https://github.com/telicent-oss/telicent-ds/issues/464)) ([5b84207](https://github.com/telicent-oss/telicent-ds/commit/5b842070660475fd202d4a35464a50cd713021ba))

## [1.7.3](https://github.com/telicent-oss/telicent-ds/compare/v1.7.2...v1.7.3) (2026-03-04)


### Bug Fixes

* issue where fonts were not being imported properly ([#462](https://github.com/telicent-oss/telicent-ds/issues/462)) ([2c41343](https://github.com/telicent-oss/telicent-ds/commit/2c41343de29b34b78b4da97b4c59e3822c77efde))

## [1.7.2](https://github.com/telicent-oss/telicent-ds/compare/v1.7.1...v1.7.2) (2026-03-03)


### Bug Fixes

* refactor autocomplete ([#458](https://github.com/telicent-oss/telicent-ds/issues/458)) ([845e24b](https://github.com/telicent-oss/telicent-ds/commit/845e24bb6820b424f6b7f37c5d1be7f85e139205))

## [1.7.1](https://github.com/telicent-oss/telicent-ds/compare/v1.7.0...v1.7.1) (2026-02-25)


### Bug Fixes

* update dropdown and other changes ([#456](https://github.com/telicent-oss/telicent-ds/issues/456)) ([d8c63d3](https://github.com/telicent-oss/telicent-ds/commit/d8c63d38b1659e8e5a0ffe99f0378029ae579605))

## [1.7.0](https://github.com/telicent-oss/telicent-ds/compare/v1.6.5...v1.7.0) (2026-02-19)


### Features

* update AppBar (UI) ([#452](https://github.com/telicent-oss/telicent-ds/issues/452)) ([1ec4d7b](https://github.com/telicent-oss/telicent-ds/commit/1ec4d7b30c44924b98976d9702a5f012fa11d7dd))


### Bug Fixes

* do not install react as dependencies ([#454](https://github.com/telicent-oss/telicent-ds/issues/454)) ([c2e746d](https://github.com/telicent-oss/telicent-ds/commit/c2e746d522a48150480d23bf3f6070b2b834e272))

## [1.6.5](https://github.com/telicent-oss/telicent-ds/compare/v1.6.4...v1.6.5) (2026-02-13)


### Bug Fixes

* get icons resolved by map ([#449](https://github.com/telicent-oss/telicent-ds/issues/449)) ([1737147](https://github.com/telicent-oss/telicent-ds/commit/17371477ad7b70a6bb2fac8d67ccdb826c291cb5))

## [1.6.4](https://github.com/telicent-oss/telicent-ds/compare/v1.6.3...v1.6.4) (2026-02-11)


### Features

* Menu, Button, LayerSelector changes ([#445](https://github.com/telicent-oss/telicent-ds/issues/445)) ([e7c1437](https://github.com/telicent-oss/telicent-ds/commit/e7c14374ea3fa4d3db7a0d94c86ce5198bf8b400))


### Bug Fixes

* add sx to card content ([#447](https://github.com/telicent-oss/telicent-ds/issues/447)) ([7edd627](https://github.com/telicent-oss/telicent-ds/commit/7edd6279789ec1e6a9e82ac0077d24e859b753ee))

## [1.6.3](https://github.com/telicent-oss/telicent-ds/compare/v1.6.2...v1.6.3) (2026-02-10)


### Bug Fixes

* TELFE-1179 change how map renders ([#443](https://github.com/telicent-oss/telicent-ds/issues/443)) ([e4193d3](https://github.com/telicent-oss/telicent-ds/commit/e4193d3b2a2820c488785ceeace262a862b8780e))

## [1.6.2](https://github.com/telicent-oss/telicent-ds/compare/v1.6.1...v1.6.2) (2026-02-03)


### Bug Fixes

* update card not to omit sx in props anymore ([#439](https://github.com/telicent-oss/telicent-ds/issues/439)) ([824cc5a](https://github.com/telicent-oss/telicent-ds/commit/824cc5a276084b99403e6bb15d026003797c7572))

## [1.6.1](https://github.com/telicent-oss/telicent-ds/compare/v1.6.0...v1.6.1) (2026-01-29)


### Bug Fixes

* **markers:** TELFE-1508 add fallback logic to markers([#436](https://github.com/telicent-oss/telicent-ds/issues/436)) ([385b4a0](https://github.com/telicent-oss/telicent-ds/commit/385b4a0d64857449da10d9c41a436dca5ca6ca0f))
* use pins regardless of markerType ([#438](https://github.com/telicent-oss/telicent-ds/issues/438)) ([2673c5a](https://github.com/telicent-oss/telicent-ds/commit/2673c5a322b09810f64ea5b6fc2aba56a726afac))

## [1.6.0](https://github.com/telicent-oss/telicent-ds/compare/v1.5.30...v1.6.0) (2026-01-22)


### Features

* **Dialog:** [TELFE-883] export children ([#432](https://github.com/telicent-oss/telicent-ds/issues/432)) ([3b6e65a](https://github.com/telicent-oss/telicent-ds/commit/3b6e65a45d21298b35eb00696448991883666c74))

## [1.5.30](https://github.com/telicent-oss/telicent-ds/compare/v1.5.29...v1.5.30) (2026-01-14)


### Bug Fixes

* **auth:** [TELFE-1477][TELFE-1423] /inactive-account bug ([#428](https://github.com/telicent-oss/telicent-ds/issues/428)) ([8cf2769](https://github.com/telicent-oss/telicent-ds/commit/8cf2769a0387ce0ba83b925a3aa43982bf53c386))

## [1.5.29](https://github.com/telicent-oss/telicent-ds/compare/v1.5.28...v1.5.29) (2025-12-17)


### Bug Fixes

* add async ([#424](https://github.com/telicent-oss/telicent-ds/issues/424)) ([eb0fc68](https://github.com/telicent-oss/telicent-ds/commit/eb0fc68e324ec4c4e2e0797d13b1580d1486b9df))

## [1.5.28](https://github.com/telicent-oss/telicent-ds/compare/v1.5.27...v1.5.28) (2025-12-16)


### Bug Fixes

* sync packages ([#421](https://github.com/telicent-oss/telicent-ds/issues/421)) ([e637d85](https://github.com/telicent-oss/telicent-ds/commit/e637d85fdc62f8d8fb49f9cecb945df94efd199a))

## [1.5.27](https://github.com/telicent-oss/telicent-ds/compare/v1.5.26...v1.5.27) (2025-12-16)


### Bug Fixes

* use correct projection ([#418](https://github.com/telicent-oss/telicent-ds/issues/418)) ([05fe5c5](https://github.com/telicent-oss/telicent-ds/commit/05fe5c5a9235cd0de8dd1d418a25fbd004e496d0))

## [1.5.26](https://github.com/telicent-oss/telicent-ds/compare/v1.5.25...v1.5.26) (2025-12-12)


### Bug Fixes

* **fe-auth-lib:** v1.0.2 ([#416](https://github.com/telicent-oss/telicent-ds/issues/416)) ([dc95d44](https://github.com/telicent-oss/telicent-ds/commit/dc95d44b6e21b27e5496be2d4c7dbdc118253ea8))

## [1.5.25](https://github.com/telicent-oss/telicent-ds/compare/v1.5.24...v1.5.25) (2025-12-11)


### Bug Fixes

* **authorize-flow:** [TELFE-1441] add matchCurrentUrl + forms ([#415](https://github.com/telicent-oss/telicent-ds/issues/415)) ([861b4be](https://github.com/telicent-oss/telicent-ds/commit/861b4beeacd80bc9687ad0532f3e9b0fbc7a3dc6))
* **Callback.tsx:** fix typo ([#412](https://github.com/telicent-oss/telicent-ds/issues/412)) ([236d237](https://github.com/telicent-oss/telicent-ds/commit/236d2373a63ae716df9df22c0939d452db7b68b1))

## [1.5.24](https://github.com/telicent-oss/telicent-ds/compare/v1.5.23...v1.5.24) (2025-12-09)


### Bug Fixes

* **withSessionHandling:** [TELFE-1440] use AxiosHeaders to clearnly read Content-Type ([#408](https://github.com/telicent-oss/telicent-ds/issues/408)) ([1c89717](https://github.com/telicent-oss/telicent-ds/commit/1c897170715d8b1c4b6787ad8b36b8d058d319ca))

## [1.5.23](https://github.com/telicent-oss/telicent-ds/compare/v1.5.22...v1.5.23) (2025-12-09)


### Bug Fixes

* **Callback.tsx:** add spinner and message ([#406](https://github.com/telicent-oss/telicent-ds/issues/406)) ([c4e55d4](https://github.com/telicent-oss/telicent-ds/commit/c4e55d4b052836de08b96633724e2c4a129d6462))

## [1.5.22](https://github.com/telicent-oss/telicent-ds/compare/v1.5.21...v1.5.22) (2025-12-08)


### Bug Fixes

* **fonts.css:** [TELFE-1436] added & bump fe-auth-lib ([#404](https://github.com/telicent-oss/telicent-ds/issues/404)) ([282857d](https://github.com/telicent-oss/telicent-ds/commit/282857d5107d39e4c40cc18e019d97533fcbb15d))

## [1.5.21](https://github.com/telicent-oss/telicent-ds/compare/v1.5.20...v1.5.21) (2025-12-08)


### Bug Fixes

* v1.5.21 ([#402](https://github.com/telicent-oss/telicent-ds/issues/402)) ([ef68b72](https://github.com/telicent-oss/telicent-ds/commit/ef68b72d7e10e83fe7ac1336e2403f8708f307ee))

## [1.5.20](https://github.com/telicent-oss/telicent-ds/compare/v1.5.19...v1.5.20) (2025-12-08)


### Bug Fixes

* **dep:** use fe-auth-lib v1.0.0 ([#399](https://github.com/telicent-oss/telicent-ds/issues/399)) ([7223076](https://github.com/telicent-oss/telicent-ds/commit/7223076f84054bcad80739352ccd0ffe15664f73))
* **dep:** use fe-auth-lib v1.0.0 ([#401](https://github.com/telicent-oss/telicent-ds/issues/401)) ([eff223e](https://github.com/telicent-oss/telicent-ds/commit/eff223ed7e5bd4c4adeedda3fd6976df69278689))

## [1.5.19](https://github.com/telicent-oss/telicent-ds/compare/v1.5.18...v1.5.19) (2025-12-05)


### Bug Fixes

* protect against undefined configs ([87a4a39](https://github.com/telicent-oss/telicent-ds/commit/87a4a396a4a6c4da021ef4d2264bab40f9ac0bdd))

## [1.5.18](https://github.com/telicent-oss/telicent-ds/compare/v1.5.17...v1.5.18) (2025-12-03)


### Bug Fixes

* better header handling ([#395](https://github.com/telicent-oss/telicent-ds/issues/395)) ([d8bcffb](https://github.com/telicent-oss/telicent-ds/commit/d8bcffb92089185409f36a75c1b8eaf3bf756d50))

## [1.5.17](https://github.com/telicent-oss/telicent-ds/compare/v1.5.16...v1.5.17) (2025-11-28)


### Bug Fixes

* bump deps ([85e4161](https://github.com/telicent-oss/telicent-ds/commit/85e4161cf05721b8a965cb048c20d2a9d5480cca))

## [1.5.16](https://github.com/telicent-oss/telicent-ds/compare/v1.5.15...v1.5.16) (2025-11-28)


### Bug Fixes

* export protected route ([#389](https://github.com/telicent-oss/telicent-ds/issues/389)) ([1da7697](https://github.com/telicent-oss/telicent-ds/commit/1da769790d7edddbe0a54cd0c275c17b436fe9a4))

## [1.5.15](https://github.com/telicent-oss/telicent-ds/compare/v1.5.14...v1.5.15) (2025-11-28)


### Bug Fixes

* update get user from client ([be51a64](https://github.com/telicent-oss/telicent-ds/commit/be51a64bab93d80f685634b445279073a5ad9ce4))

## [1.5.14](https://github.com/telicent-oss/telicent-ds/compare/v1.5.13...v1.5.14) (2025-11-26)


### Bug Fixes

* bump fe-auth-lib ([#384](https://github.com/telicent-oss/telicent-ds/issues/384)) ([1a01e52](https://github.com/telicent-oss/telicent-ds/commit/1a01e52507f3f0d9c616fc03774d9a31f72aaf44))

## [1.5.13](https://github.com/telicent-oss/telicent-ds/compare/v1.5.12...v1.5.13) (2025-11-24)


### Bug Fixes

* bump fe-auth-lib ([#382](https://github.com/telicent-oss/telicent-ds/issues/382)) ([a9b1671](https://github.com/telicent-oss/telicent-ds/commit/a9b1671d0099ba0268c6e9b70beae3206a460bab))

## [1.5.12](https://github.com/telicent-oss/telicent-ds/compare/v1.5.11...v1.5.12) (2025-11-24)


### Bug Fixes

* **MiniSearchBox:** [TELFE-1401] allow disabled ([#380](https://github.com/telicent-oss/telicent-ds/issues/380)) ([cf096c6](https://github.com/telicent-oss/telicent-ds/commit/cf096c6de1edc569b57ee7de79f37fc28f86508b))

## [1.5.11](https://github.com/telicent-oss/telicent-ds/compare/v1.5.10...v1.5.11) (2025-11-21)


### Bug Fixes

* Telfe 1414/suppress check auth modal ([#378](https://github.com/telicent-oss/telicent-ds/issues/378)) ([0627fb4](https://github.com/telicent-oss/telicent-ds/commit/0627fb4c9e2143fa14067f421aa8aa5149fd1f77))

## [1.5.10](https://github.com/telicent-oss/telicent-ds/compare/v1.5.9...v1.5.10) (2025-11-21)


### Bug Fixes

* **Button:** error state ([#375](https://github.com/telicent-oss/telicent-ds/issues/375)) ([99ff2ed](https://github.com/telicent-oss/telicent-ds/commit/99ff2ed04e7cf9bb0fd96f033fc1a3317765b7fc))

## [1.5.9](https://github.com/telicent-oss/telicent-ds/compare/v1.5.8...v1.5.9) (2025-11-21)


### Bug Fixes

* **SearchBox:** enabled disabled TELFE-1401 ([#369](https://github.com/telicent-oss/telicent-ds/issues/369)) ([f12c8aa](https://github.com/telicent-oss/telicent-ds/commit/f12c8aa409f6f32592a901ffeefb009388669024))
* Telfe 1414/suppress check auth modal ([#376](https://github.com/telicent-oss/telicent-ds/issues/376)) ([8342d20](https://github.com/telicent-oss/telicent-ds/commit/8342d205933a169c7d038c8473bc9539a794c13f))

## [1.5.8](https://github.com/telicent-oss/telicent-ds/compare/v1.5.7...v1.5.8) (2025-11-19)


### Bug Fixes

* suppress modal for check endpoint ([#372](https://github.com/telicent-oss/telicent-ds/issues/372)) ([1cf2993](https://github.com/telicent-oss/telicent-ds/commit/1cf29935e1162f0ab3930337671c84968bd2579a))

## [1.5.7](https://github.com/telicent-oss/telicent-ds/compare/v1.5.6...v1.5.7) (2025-11-19)


### Bug Fixes

* add payload checks ([#370](https://github.com/telicent-oss/telicent-ds/issues/370)) ([09d39ce](https://github.com/telicent-oss/telicent-ds/commit/09d39ce3f77a74c6866b31f1d3f151f331484e6f))

## [1.5.6](https://github.com/telicent-oss/telicent-ds/compare/v1.5.5...v1.5.6) (2025-11-18)


### Bug Fixes

* pass data and header to auth'd request ([82ded99](https://github.com/telicent-oss/telicent-ds/commit/82ded99bcc3d086a9c98d2047e58571ca27686c6))

## [1.5.5](https://github.com/telicent-oss/telicent-ds/compare/v1.5.4...v1.5.5) (2025-11-18)


### Bug Fixes

* complete login flow ([#365](https://github.com/telicent-oss/telicent-ds/issues/365)) ([f4d2290](https://github.com/telicent-oss/telicent-ds/commit/f4d2290e321b42ec6226095d660b7da97b1b2f6f))

## [1.5.4](https://github.com/telicent-oss/telicent-ds/compare/v1.5.3...v1.5.4) (2025-11-17)


### Bug Fixes

* prevent infinite loop ([#363](https://github.com/telicent-oss/telicent-ds/issues/363)) ([3efe78c](https://github.com/telicent-oss/telicent-ds/commit/3efe78cf4a953903e64183fa5eb2a26f727a6b6d))

## [1.5.3](https://github.com/telicent-oss/telicent-ds/compare/v1.5.2...v1.5.3) (2025-11-17)


### Bug Fixes

* add callback page ([#361](https://github.com/telicent-oss/telicent-ds/issues/361)) ([debac40](https://github.com/telicent-oss/telicent-ds/commit/debac409b98a966044a4d8765814120aebfb5a84))

## [1.5.2](https://github.com/telicent-oss/telicent-ds/compare/v1.5.1...v1.5.2) (2025-11-12)


### Bug Fixes

* revert useAuthSync ([31c6291](https://github.com/telicent-oss/telicent-ds/commit/31c6291af0408607179df7a1d38f755ac25a2b80))

## [1.5.1](https://github.com/telicent-oss/telicent-ds/compare/v1.5.0...v1.5.1) (2025-11-11)


### Bug Fixes

* revert useAuthSync ([#355](https://github.com/telicent-oss/telicent-ds/issues/355)) ([64625e8](https://github.com/telicent-oss/telicent-ds/commit/64625e823078e68de24e4f6ca487bf77d516cba5))

## [1.5.0](https://github.com/telicent-oss/telicent-ds/compare/v1.4.1...v1.5.0) (2025-11-10)


### Features

* ds changes ([#351](https://github.com/telicent-oss/telicent-ds/issues/351)) ([237d2e1](https://github.com/telicent-oss/telicent-ds/commit/237d2e157bcecbaf73702694506a641e8918f630))

## [1.4.1](https://github.com/telicent-oss/telicent-ds/compare/v1.4.0...v1.4.1) (2025-11-07)


### Bug Fixes

* **publish.yml:** remove tag ([#352](https://github.com/telicent-oss/telicent-ds/issues/352)) ([d77c90c](https://github.com/telicent-oss/telicent-ds/commit/d77c90ceb9c089f2dfd35b22be03119708bfae21))

## [1.4.0](https://github.com/telicent-oss/telicent-ds/compare/v1.3.1...v1.4.0) (2025-11-07)


### Features

* add AuthProvider ([#349](https://github.com/telicent-oss/telicent-ds/issues/349)) ([e712013](https://github.com/telicent-oss/telicent-ds/commit/e712013bededaf2c211181e94aa72097182c5b7a))

## [1.3.1](https://github.com/telicent-oss/telicent-ds/compare/v1.3.0...v1.3.1) (2025-11-06)


### Bug Fixes

* update searchbox to accept width ([#347](https://github.com/telicent-oss/telicent-ds/issues/347)) ([18288eb](https://github.com/telicent-oss/telicent-ds/commit/18288eb362f7f21d0afc3e73f7dbcd1182d09933))

## [1.3.0](https://github.com/telicent-oss/telicent-ds/compare/v1.2.1...v1.3.0) (2025-11-04)


### Features

* **AUTH_V2:** authorize-flow story with Oauth client ([#320](https://github.com/telicent-oss/telicent-ds/issues/320)) ([d45b19b](https://github.com/telicent-oss/telicent-ds/commit/d45b19b7fcf46b6a0aa692ba73a91f648ffaf515))

## [1.2.1](https://github.com/telicent-oss/telicent-ds/compare/v1.2.0...v1.2.1) (2025-10-28)


### Bug Fixes

* update unmounting logic for layersRef ([#343](https://github.com/telicent-oss/telicent-ds/issues/343)) ([8be62b9](https://github.com/telicent-oss/telicent-ds/commit/8be62b90d5ccfb6908297ae83c3c4f96c70cb90e))

## [1.2.0](https://github.com/telicent-oss/telicent-ds/compare/v1.1.2...v1.2.0) (2025-10-28)


### Features

* update text field and select to pass ref ([#336](https://github.com/telicent-oss/telicent-ds/issues/336)) ([c15498c](https://github.com/telicent-oss/telicent-ds/commit/c15498c24498d3c96af95d89f488cdbb308e0a24))

## [1.1.2](https://github.com/telicent-oss/telicent-ds/compare/v1.1.1...v1.1.2) (2025-10-27)


### Bug Fixes

* pan to feature ([#339](https://github.com/telicent-oss/telicent-ds/issues/339)) ([c3e8812](https://github.com/telicent-oss/telicent-ds/commit/c3e88127b362aab9c7afe677e16762d89700a0b2))

## [1.1.1](https://github.com/telicent-oss/telicent-ds/compare/v1.1.0...v1.1.1) (2025-10-27)


### Bug Fixes

* expose layersRef ([#337](https://github.com/telicent-oss/telicent-ds/issues/337)) ([4443066](https://github.com/telicent-oss/telicent-ds/commit/44430669d39d90b6d628c0683c08b7e5b510fee0))

## [1.1.0](https://github.com/telicent-oss/telicent-ds/compare/v1.0.4...v1.1.0) (2025-10-23)


### Features

* Telfe 1325/user configured map ([#321](https://github.com/telicent-oss/telicent-ds/issues/321)) ([06cfd46](https://github.com/telicent-oss/telicent-ds/commit/06cfd468f8adb6a7aa40266d6b21e71a3ca4fc0b))

## [1.0.4](https://github.com/telicent-oss/telicent-ds/compare/v1.0.3...v1.0.4) (2025-10-21)


### Bug Fixes

* update publish yml ([#332](https://github.com/telicent-oss/telicent-ds/issues/332)) ([8d0a927](https://github.com/telicent-oss/telicent-ds/commit/8d0a92783ff625e0daafb2d4fa637a4a0eb2e9b1))

## [1.0.3](https://github.com/telicent-oss/telicent-ds/compare/v1.0.2...v1.0.3) (2025-10-21)


### Bug Fixes

* update workflow ([#330](https://github.com/telicent-oss/telicent-ds/issues/330)) ([60eba85](https://github.com/telicent-oss/telicent-ds/commit/60eba857805c9cc7f05c0c67409871cfc1573a7e))

## [1.0.2](https://github.com/telicent-oss/telicent-ds/compare/v1.0.1...v1.0.2) (2025-10-21)


### Bug Fixes

* update fixed panels and tests ([#328](https://github.com/telicent-oss/telicent-ds/issues/328)) ([7376ab4](https://github.com/telicent-oss/telicent-ds/commit/7376ab4c482c00343a8dbc739fb203e5c02f558b))

## [1.0.1](https://github.com/telicent-oss/telicent-ds/compare/v1.0.0...v1.0.1) (2025-10-14)


### Bug Fixes

* remove title from copy to clipboard and tooltip already has a title prop ([#324](https://github.com/telicent-oss/telicent-ds/issues/324)) ([3662108](https://github.com/telicent-oss/telicent-ds/commit/3662108471e9b419edb77d30911cb09fa15538ed))

## [1.0.0](https://github.com/telicent-oss/telicent-ds/compare/v0.31.4...v1.0.0) (2025-10-09)


### ⚠ BREAKING CHANGES

* update miniSearch and toolbar ([#322](https://github.com/telicent-oss/telicent-ds/issues/322))

### Bug Fixes

* update miniSearch and toolbar ([#322](https://github.com/telicent-oss/telicent-ds/issues/322)) ([4783cf0](https://github.com/telicent-oss/telicent-ds/commit/4783cf00865a93a97b84fd6fcf21e10bfe33d504))

## [0.31.4](https://github.com/telicent-oss/telicent-ds/compare/v0.31.3...v0.31.4) (2025-09-26)


### Bug Fixes

* **map:** [TELFE-1316] dark map attribution style ([#316](https://github.com/telicent-oss/telicent-ds/issues/316)) ([330e804](https://github.com/telicent-oss/telicent-ds/commit/330e804ec2e3d4283aa10501a60ecae98d08169d))
* remove border around user profile modal ([#317](https://github.com/telicent-oss/telicent-ds/issues/317)) ([12a3eb5](https://github.com/telicent-oss/telicent-ds/commit/12a3eb507f4c2cc24a671fa80dfd6ceff1ba8d4d))

## [0.31.3](https://github.com/telicent-oss/telicent-ds/compare/v0.31.2...v0.31.3) (2025-09-10)


### Bug Fixes

* update tree view styles and accept sx ([#314](https://github.com/telicent-oss/telicent-ds/issues/314)) ([a55be24](https://github.com/telicent-oss/telicent-ds/commit/a55be246364028ddb7aee47fab982e23144b2a4c))
* use @telicent-oss/mui-icons-material ([#312](https://github.com/telicent-oss/telicent-ds/issues/312)) ([08549d7](https://github.com/telicent-oss/telicent-ds/commit/08549d7f03f0de7af7babe3f7baaadbf3c1c4041))

## [0.31.2](https://github.com/telicent-oss/telicent-ds/compare/v0.31.1...v0.31.2) (2025-08-20)


### Bug Fixes

* empty pr to raise version ([#310](https://github.com/telicent-oss/telicent-ds/issues/310)) ([a6f7457](https://github.com/telicent-oss/telicent-ds/commit/a6f745734f37d10b21b5520bbf8480dc0006f206))
* raising the version of the ds ([a6f7457](https://github.com/telicent-oss/telicent-ds/commit/a6f745734f37d10b21b5520bbf8480dc0006f206))
* text field and editable text field changes ([#309](https://github.com/telicent-oss/telicent-ds/issues/309)) ([8ef461d](https://github.com/telicent-oss/telicent-ds/commit/8ef461d9cb9d2e06534912eec2af9fc6268146ff))

## [0.31.1](https://github.com/telicent-oss/telicent-ds/compare/v0.31.0...v0.31.1) (2025-08-15)


### Bug Fixes

* export textField ([#306](https://github.com/telicent-oss/telicent-ds/issues/306)) ([b5389c1](https://github.com/telicent-oss/telicent-ds/commit/b5389c1af4edf53be9a2a1be2eb8794ef39691e1))
* text field and input text field ([#307](https://github.com/telicent-oss/telicent-ds/issues/307)) ([ba7779a](https://github.com/telicent-oss/telicent-ds/commit/ba7779a65577156721c671b2f0c7d8f9212c91be))

## [0.31.0](https://github.com/telicent-oss/telicent-ds/compare/v0.30.2...v0.31.0) (2025-08-14)


### Features

* add copy to clipboard button ([#298](https://github.com/telicent-oss/telicent-ds/issues/298)) ([7473baf](https://github.com/telicent-oss/telicent-ds/commit/7473baf54d7052a47e00813fa242640a4772cc88))
* Date and Time Picker ([#301](https://github.com/telicent-oss/telicent-ds/issues/301)) ([25e0a86](https://github.com/telicent-oss/telicent-ds/commit/25e0a867c889d24698b3813a0b45cfaa7267b097))
* Text Field / Editable Text Field ([#303](https://github.com/telicent-oss/telicent-ds/issues/303)) ([14c6b60](https://github.com/telicent-oss/telicent-ds/commit/14c6b6000f02c887260e478eb6ffb2381190e6e3))


### Bug Fixes

* buttons ([#302](https://github.com/telicent-oss/telicent-ds/issues/302)) ([3c5506e](https://github.com/telicent-oss/telicent-ds/commit/3c5506effd9ff9620060271435801c3a4c207a90))
* remove colour override of button ([#305](https://github.com/telicent-oss/telicent-ds/issues/305)) ([30cf366](https://github.com/telicent-oss/telicent-ds/commit/30cf366dd9f521550f74ad3b7a6af2930b72c5fd))
* update colour palettes ([#304](https://github.com/telicent-oss/telicent-ds/issues/304)) ([b5d765a](https://github.com/telicent-oss/telicent-ds/commit/b5d765a0268f90d49827e60c086a724a098e6b95))

## [0.30.2](https://github.com/telicent-oss/telicent-ds/compare/v0.30.1...v0.30.2) (2025-07-28)


### Bug Fixes

* **MapCanvas:** [TELFE-647] fitBounds() next tick & after re-layout ([#296](https://github.com/telicent-oss/telicent-ds/issues/296)) ([c68d6c5](https://github.com/telicent-oss/telicent-ds/commit/c68d6c5b341cd81249a068a85db5880f9552cb52))

## [0.30.1](https://github.com/telicent-oss/telicent-ds/compare/v0.30.0...v0.30.1) (2025-07-24)


### Bug Fixes

* **Drawer:** [TELFE-647] allow children ([#294](https://github.com/telicent-oss/telicent-ds/issues/294)) ([898aab0](https://github.com/telicent-oss/telicent-ds/commit/898aab03ed1f50cdf81c56378a7ca9795b19d503))

## [0.30.0](https://github.com/telicent-oss/telicent-ds/compare/v0.29.0...v0.30.0) (2025-07-24)


### Features

* [TELFE-647] Search in map components ([#291](https://github.com/telicent-oss/telicent-ds/issues/291)) ([385eb6b](https://github.com/telicent-oss/telicent-ds/commit/385eb6bf3c155facf561807189ffe45ffa781021))

## [0.29.0](https://github.com/telicent-oss/telicent-ds/compare/v0.28.2...v0.29.0) (2025-07-18)


### Features

* Telfe 1037/preferred labels ([#288](https://github.com/telicent-oss/telicent-ds/issues/288)) ([475c207](https://github.com/telicent-oss/telicent-ds/commit/475c207ade17a4946ab2e8ad334f6e75671967b1))

## [0.28.2](https://github.com/telicent-oss/telicent-ds/compare/v0.28.1...v0.28.2) (2025-07-10)


### Bug Fixes

* **typescript:** fix errors, re-enable checks ([#286](https://github.com/telicent-oss/telicent-ds/issues/286)) ([229e1e4](https://github.com/telicent-oss/telicent-ds/commit/229e1e45eba6cd47bb8c5f92f24fd5fb7748ed4b))

## [0.28.1](https://github.com/telicent-oss/telicent-ds/compare/v0.28.0...v0.28.1) (2025-07-07)


### Bug Fixes

* **consumers of rdfservice:** bump to v1.0.0 ([#284](https://github.com/telicent-oss/telicent-ds/issues/284)) ([920a0ed](https://github.com/telicent-oss/telicent-ds/commit/920a0ed16d3f0b04d29f23b90dfe1326e4048057))

## [0.28.0](https://github.com/telicent-oss/telicent-ds/compare/v0.27.8...v0.28.0) (2025-07-04)


### Features

* add checkbox component ([#283](https://github.com/telicent-oss/telicent-ds/issues/283)) ([c318b1e](https://github.com/telicent-oss/telicent-ds/commit/c318b1e91e6609f1070d3b29b561d33573a9e265))
* add select dropdown ([#279](https://github.com/telicent-oss/telicent-ds/issues/279)) ([c5308ea](https://github.com/telicent-oss/telicent-ds/commit/c5308eafca55d03c06a5512fc4c5086e4f4dc7fe))
* added a select dropdown menu that uses mui select under the hood. ([c5308ea](https://github.com/telicent-oss/telicent-ds/commit/c5308eafca55d03c06a5512fc4c5086e4f4dc7fe))

## [0.27.8](https://github.com/telicent-oss/telicent-ds/compare/v0.27.7...v0.27.8) (2025-07-01)


### Bug Fixes

* [TELFE-1223] better theme ([#280](https://github.com/telicent-oss/telicent-ds/issues/280)) ([5231d19](https://github.com/telicent-oss/telicent-ds/commit/5231d1926f0aeda56f97f1a457bd7f013199d0d8))

## [0.27.7](https://github.com/telicent-oss/telicent-ds/compare/v0.27.6...v0.27.7) (2025-06-27)


### Bug Fixes

* **auth-flow:** [TELFE-1216] USER_CHANGED replace configurable ([#277](https://github.com/telicent-oss/telicent-ds/issues/277)) ([41f7048](https://github.com/telicent-oss/telicent-ds/commit/41f70480a24f1e3fb9f27f3075f13ef8328d74fb))

## [0.27.6](https://github.com/telicent-oss/telicent-ds/compare/v0.27.5...v0.27.6) (2025-06-27)


### Bug Fixes

* add close button to auth modal ([#275](https://github.com/telicent-oss/telicent-ds/issues/275)) ([0c702e2](https://github.com/telicent-oss/telicent-ds/commit/0c702e2b138e9d08f7159d6f99bcae2cb2768dc5))

## [0.27.5](https://github.com/telicent-oss/telicent-ds/compare/v0.27.4...v0.27.5) (2025-06-25)


### Bug Fixes

* reload page when switch user ([#273](https://github.com/telicent-oss/telicent-ds/issues/273)) ([76311e4](https://github.com/telicent-oss/telicent-ds/commit/76311e43b74745f78982aa27d651af6161812a92))

## [0.27.4](https://github.com/telicent-oss/telicent-ds/compare/v0.27.3...v0.27.4) (2025-06-24)


### Bug Fixes

* **peerDeps:** add react-query ([#270](https://github.com/telicent-oss/telicent-ds/issues/270)) ([1644f55](https://github.com/telicent-oss/telicent-ds/commit/1644f55cb0a771c6e67ed0c21c1a1721fe827f06))

## [0.27.3](https://github.com/telicent-oss/telicent-ds/compare/v0.27.2...v0.27.3) (2025-06-23)


### Bug Fixes

* add scroll y to auth modal ([#268](https://github.com/telicent-oss/telicent-ds/issues/268)) ([ef1992c](https://github.com/telicent-oss/telicent-ds/commit/ef1992c689114f9267eee25e7f6b7f1a547d8990))

## [0.27.2](https://github.com/telicent-oss/telicent-ds/compare/v0.27.1...v0.27.2) (2025-06-23)


### Bug Fixes

* create new broadcast instances ([#266](https://github.com/telicent-oss/telicent-ds/issues/266)) ([6c8f98c](https://github.com/telicent-oss/telicent-ds/commit/6c8f98c21ae62cac179778c64ea905e36fd8051e))

## [0.27.1](https://github.com/telicent-oss/telicent-ds/compare/v0.27.0...v0.27.1) (2025-06-20)


### Bug Fixes

* handle strict mode ([#264](https://github.com/telicent-oss/telicent-ds/issues/264)) ([7ab64e5](https://github.com/telicent-oss/telicent-ds/commit/7ab64e50500715ebc7379a4992c082e66bdbba06))

## [0.27.0](https://github.com/telicent-oss/telicent-ds/compare/v0.26.0...v0.27.0) (2025-06-20)


### Features

* add auth modal TELFE-1096 ([#261](https://github.com/telicent-oss/telicent-ds/issues/261)) ([4a75f3a](https://github.com/telicent-oss/telicent-ds/commit/4a75f3ad20d420208b57eb3253d4cd879d1387d2))

## [0.26.0](https://github.com/telicent-oss/telicent-ds/compare/v0.25.1...v0.26.0) (2025-06-18)


### Features

* **Logger:** [TELFE-1184] added ([#259](https://github.com/telicent-oss/telicent-ds/issues/259)) ([2072da7](https://github.com/telicent-oss/telicent-ds/commit/2072da7e44bc25a1bd25e426043d78cb47962390))

## [0.25.1](https://github.com/telicent-oss/telicent-ds/compare/v0.25.0...v0.25.1) (2025-06-10)


### Bug Fixes

* **UIThemeProvider:** cache themes ([#255](https://github.com/telicent-oss/telicent-ds/issues/255)) ([4b9a10b](https://github.com/telicent-oss/telicent-ds/commit/4b9a10baef6d1d92f2206a5520ed4f89271d4f42))

## [0.25.0](https://github.com/telicent-oss/telicent-ds/compare/v0.24.0...v0.25.0) (2025-06-03)


### Features

* **ErrorFallback:** [TELFE-1175] added ([#256](https://github.com/telicent-oss/telicent-ds/issues/256)) ([4748ebe](https://github.com/telicent-oss/telicent-ds/commit/4748ebe6378a3adc51d0684c62d4659660660fd7))

## [0.24.0](https://github.com/telicent-oss/telicent-ds/compare/v0.23.2...v0.24.0) (2025-05-24)


### Features

* **logout-syncer:** [TELFE-1131] add logout-syncer ([#254](https://github.com/telicent-oss/telicent-ds/issues/254)) ([4b4d5af](https://github.com/telicent-oss/telicent-ds/commit/4b4d5af5278e12f6a705a38abc05e16dcc2e56ab))


### Bug Fixes

* update react element schema ([#252](https://github.com/telicent-oss/telicent-ds/issues/252)) ([02ffd3e](https://github.com/telicent-oss/telicent-ds/commit/02ffd3e9570602ae300fb43de31f0d766f7c2e40))

## [0.23.2](https://github.com/telicent-oss/telicent-ds/compare/v0.23.1...v0.23.2) (2025-05-13)


### Bug Fixes

* **utils-lib:** [TELFE-1126] add GRAPH_APP.QUERY_PARAM.NODES ([#250](https://github.com/telicent-oss/telicent-ds/issues/250)) ([175a11e](https://github.com/telicent-oss/telicent-ds/commit/175a11e0eacabef4645116e05459897256fe674d))

## [0.23.1](https://github.com/telicent-oss/telicent-ds/compare/v0.23.0...v0.23.1) (2025-05-09)


### Bug Fixes

* update button to include a non-styled version and flexbox to accept ref. ([#247](https://github.com/telicent-oss/telicent-ds/issues/247)) ([1db1e2b](https://github.com/telicent-oss/telicent-ds/commit/1db1e2bbda506a1264b92fcdb87cd48e5c2b6c5e))

## [0.23.0](https://github.com/telicent-oss/telicent-ds/compare/v0.22.0...v0.23.0) (2025-04-15)


### Features

* add dropdown button ([#243](https://github.com/telicent-oss/telicent-ds/issues/243)) ([8c3a4f0](https://github.com/telicent-oss/telicent-ds/commit/8c3a4f08fdb75e4224c57af6dbf8580592d1b409))

## [0.22.0](https://github.com/telicent-oss/telicent-ds/compare/v0.21.1...v0.22.0) (2025-03-31)


### Features

* **tefe:** [TELFE-920] add ([#241](https://github.com/telicent-oss/telicent-ds/issues/241)) ([92c3a9f](https://github.com/telicent-oss/telicent-ds/commit/92c3a9fd252c09de41f2babf5802fc9824ad8268))


### Bug Fixes

* add refs to all buttons ([#242](https://github.com/telicent-oss/telicent-ds/issues/242)) ([46fb2e5](https://github.com/telicent-oss/telicent-ds/commit/46fb2e5e61292ca79ca13623bcfdb57bd90c429b))
* **story-coverage.test.ts:** [TELFE-1022] added ([#236](https://github.com/telicent-oss/telicent-ds/issues/236)) ([4d888bd](https://github.com/telicent-oss/telicent-ds/commit/4d888bd1b4c12a177d69908e7f8632d836db4628))

## [0.21.1](https://github.com/telicent-oss/telicent-ds/compare/v0.21.0...v0.21.1) (2025-03-28)


### Bug Fixes

* update modal ([#237](https://github.com/telicent-oss/telicent-ds/issues/237)) ([603cdb6](https://github.com/telicent-oss/telicent-ds/commit/603cdb6b8e668c6ff142115bba60cb1c4f62d4f8))

## [0.21.0](https://github.com/telicent-oss/telicent-ds/compare/v0.20.0...v0.21.0) (2025-03-24)


### Features

* update app bar to make brand optional ([#234](https://github.com/telicent-oss/telicent-ds/issues/234)) ([0c94d12](https://github.com/telicent-oss/telicent-ds/commit/0c94d12b10ab9c5b29eb8b61872909900fbf752f))

## [0.20.0](https://github.com/telicent-oss/telicent-ds/compare/v0.19.2...v0.20.0) (2025-03-20)


### Features

* **codec:** [TELFE-1023] added ([#232](https://github.com/telicent-oss/telicent-ds/issues/232)) ([239a539](https://github.com/telicent-oss/telicent-ds/commit/239a5398e3e0bd72e7143436e178c606e3ae6169))

## [0.19.2](https://github.com/telicent-oss/telicent-ds/compare/v0.19.1...v0.19.2) (2025-03-13)


### Bug Fixes

* update bg colour on dark mode and added user portal to stories ([#229](https://github.com/telicent-oss/telicent-ds/issues/229)) ([221a589](https://github.com/telicent-oss/telicent-ds/commit/221a5895fca70536a0a5e845290ed06c4fbe025f))

## [0.19.1](https://github.com/telicent-oss/telicent-ds/compare/v0.19.0...v0.19.1) (2025-03-12)


### Bug Fixes

* **MiniSearchAutocomplete:** add onKeyDown prop ([b20af55](https://github.com/telicent-oss/telicent-ds/commit/b20af55b188d97aa94fff8e74714f08895032abf))
* **MiniSearchAutocomplete:** add onKeyDown prop ([d63ba3d](https://github.com/telicent-oss/telicent-ds/commit/d63ba3d8f9ae162697ea1a77591715f47cb0766e))

## [0.19.0](https://github.com/telicent-oss/telicent-ds/compare/v0.18.6...v0.19.0) (2025-03-12)


### Features

* app switch update ([#223](https://github.com/telicent-oss/telicent-ds/issues/223)) ([eba0567](https://github.com/telicent-oss/telicent-ds/commit/eba0567939d3a13cb0135bca4b5a5527ffdb2ab2))


### Bug Fixes

* run on search when list item is selected ([6bda1b1](https://github.com/telicent-oss/telicent-ds/commit/6bda1b1ff8e8dde2efc887bdd77c7fad795fa72e))
* run on search when list item is selected ([4552368](https://github.com/telicent-oss/telicent-ds/commit/455236827d2d4b052563d5fc60f1654f5fb480c7))

## [0.18.6](https://github.com/telicent-oss/telicent-ds/compare/v0.18.5...v0.18.6) (2025-03-11)


### Bug Fixes

* pan to features when map is loaded or markers change ([dc592da](https://github.com/telicent-oss/telicent-ds/commit/dc592da373ee9f1e89297f4a572d1c361d23b1d9))
* Remove unwanted Paper background in dark mode & update AppBar elevation ([#218](https://github.com/telicent-oss/telicent-ds/issues/218)) ([57780ab](https://github.com/telicent-oss/telicent-ds/commit/57780abafa48a369febc59a4a1c1054035deecc7))
* use onLoad to ensure ref is loaded ([dc592da](https://github.com/telicent-oss/telicent-ds/commit/dc592da373ee9f1e89297f4a572d1c361d23b1d9))
* use onLoad to ensure ref is loaded ([6265b62](https://github.com/telicent-oss/telicent-ds/commit/6265b623c47a6a26ab411be0003d56f368496130))

## [0.18.5](https://github.com/telicent-oss/telicent-ds/compare/v0.18.4...v0.18.5) (2025-03-10)


### Bug Fixes

* **autocomplete:** fix duplicate key error ([f626370](https://github.com/telicent-oss/telicent-ds/commit/f6263706b818e1b924e2010692072a050db09e17))
* **FloatingPanelDockItem:** remove close button from docked items ([de073b5](https://github.com/telicent-oss/telicent-ds/commit/de073b5c947c60f6b28ba900482c2a53c69204df))
* telicent-oss/TELFE-848/uplift-fixes ([11bf345](https://github.com/telicent-oss/telicent-ds/commit/11bf345721f33fdc93b4bcc48a6a365884587a20))

## [0.18.4](https://github.com/telicent-oss/telicent-ds/compare/v0.18.3...v0.18.4) (2025-03-07)


### Bug Fixes

* map snapping back to bounds ([6c2f6fb](https://github.com/telicent-oss/telicent-ds/commit/6c2f6fb1ed58692d36391d83e7ce82d540ba4434))
* map snapping back to bounds ([6c2f6fb](https://github.com/telicent-oss/telicent-ds/commit/6c2f6fb1ed58692d36391d83e7ce82d540ba4434))
* map snapping back to bounds ([2b8945f](https://github.com/telicent-oss/telicent-ds/commit/2b8945f053be93b4ba3db83894464006e6ed970f))

## [0.18.3](https://github.com/telicent-oss/telicent-ds/compare/v0.18.2...v0.18.3) (2025-03-06)


### Bug Fixes

* compact-attribution-color forced to be black rather than inherit ([5cc66eb](https://github.com/telicent-oss/telicent-ds/commit/5cc66eb25026117f4e23143f92d978c2627ec40b))
* make text black ([5cc66eb](https://github.com/telicent-oss/telicent-ds/commit/5cc66eb25026117f4e23143f92d978c2627ec40b))
* make text black ([5e7614c](https://github.com/telicent-oss/telicent-ds/commit/5e7614cd6ac2547d73d23a1a10a8946f677794ce))

## [0.18.2](https://github.com/telicent-oss/telicent-ds/compare/v0.18.1...v0.18.2) (2025-03-06)


### Bug Fixes

* updating styles to match figma ([#212](https://github.com/telicent-oss/telicent-ds/issues/212)) ([1a21bef](https://github.com/telicent-oss/telicent-ds/commit/1a21bef5ad377819ecdc965b62b9832ba783fbd5))

## [0.18.1](https://github.com/telicent-oss/telicent-ds/compare/v0.18.0...v0.18.1) (2025-03-05)


### Bug Fixes

* bounds trigger to stop juddering ([5f0fac4](https://github.com/telicent-oss/telicent-ds/commit/5f0fac40e9fd920c22f0907b529f3066942c5fa2))
* bounds trigger to stop juddering ([c320be2](https://github.com/telicent-oss/telicent-ds/commit/c320be28c1d9b0b823f609002bfba4f6935af4a8))
* bounds-animation ([5f0fac4](https://github.com/telicent-oss/telicent-ds/commit/5f0fac40e9fd920c22f0907b529f3066942c5fa2))

## [0.18.0](https://github.com/telicent-oss/telicent-ds/compare/v0.17.1...v0.18.0) (2025-03-04)


### Features

* add on click function to AppBar ([#208](https://github.com/telicent-oss/telicent-ds/issues/208)) ([dafa241](https://github.com/telicent-oss/telicent-ds/commit/dafa24123de34b8075ef0979d284d9cc7a0166c3))

## [0.17.1](https://github.com/telicent-oss/telicent-ds/compare/v0.17.0...v0.17.1) (2025-03-03)


### Bug Fixes

* set max transition duration ([852fc80](https://github.com/telicent-oss/telicent-ds/commit/852fc8047bccae0ba658d6beb3e815ebc00c8d87))

## [0.17.0](https://github.com/telicent-oss/telicent-ds/compare/v0.16.2...v0.17.0) (2025-03-03)


### Features

* (feature-map): integrate maplibre map instance ([24d47f3](https://github.com/telicent-oss/telicent-ds/commit/24d47f3ca210d63fe5aaf561e38f3dee991f5e11))


### Bug Fixes

* add polygon and geopoint logic and layers ([2bd2400](https://github.com/telicent-oss/telicent-ds/commit/2bd240041f2357f7c03b95042be0337271ba548a))
* remove obj proxy ([3c42d4e](https://github.com/telicent-oss/telicent-ds/commit/3c42d4efd48b25c8ed0c2323244bdca6ceaae51b))
* remove second instance of mock ([18c3bba](https://github.com/telicent-oss/telicent-ds/commit/18c3bbae56887feae54fd5fb2ab62860a9817e02))
* resolve unnecessary mocks ([17f9712](https://github.com/telicent-oss/telicent-ds/commit/17f971220125db8266754376177bb5bbd52cccff))

## [0.16.2](https://github.com/telicent-oss/telicent-ds/compare/v0.16.1...v0.16.2) (2025-02-26)


### Bug Fixes

* version number rendering on top of brand if too long ([#201](https://github.com/telicent-oss/telicent-ds/issues/201)) ([44709f0](https://github.com/telicent-oss/telicent-ds/commit/44709f04c2182e4c04195e3e4880b4de6190b209))

## [0.16.1](https://github.com/telicent-oss/telicent-ds/compare/v0.16.0...v0.16.1) (2025-02-25)


### Bug Fixes

* app switch on app bar ([#199](https://github.com/telicent-oss/telicent-ds/issues/199)) ([23e8523](https://github.com/telicent-oss/telicent-ds/commit/23e85233b8de4df6c998fd1aab724dabb3bc9e7c))
* AppBar - background colour in dark mode ([f0b9aa6](https://github.com/telicent-oss/telicent-ds/commit/f0b9aa6c1de6ca8c9d3dcaf984db9d8cfea9b0b8))
* AppBar - background colour in dark mode  ([f0b9aa6](https://github.com/telicent-oss/telicent-ds/commit/f0b9aa6c1de6ca8c9d3dcaf984db9d8cfea9b0b8))

## [0.16.0](https://github.com/telicent-oss/telicent-ds/compare/v0.15.1...v0.16.0) (2025-02-24)


### Features

* bump version ([#195](https://github.com/telicent-oss/telicent-ds/issues/195)) ([b4e683d](https://github.com/telicent-oss/telicent-ds/commit/b4e683d7c5937c2eac546901d9c9f4b65878c9a4))

## [0.15.1](https://github.com/telicent-oss/telicent-ds/compare/v0.15.0...v0.15.1) (2025-02-14)


### Bug Fixes

* rm SocketedText add ButtonStories ([#192](https://github.com/telicent-oss/telicent-ds/issues/192)) ([66fa1cc](https://github.com/telicent-oss/telicent-ds/commit/66fa1ccffcc0f3ab7e7b00480b10ddc80ac8030d))

## [0.15.0](https://github.com/telicent-oss/telicent-ds/compare/v0.14.0...v0.15.0) (2025-02-12)


### Features

* **component-library:** [TELFE-958] SocketedText ([#190](https://github.com/telicent-oss/telicent-ds/issues/190)) ([24b67c4](https://github.com/telicent-oss/telicent-ds/commit/24b67c454a564f88600421090ee0ebbaab1979b8))

## [0.14.0](https://github.com/telicent-oss/telicent-ds/compare/v0.13.0...v0.14.0) (2025-02-05)


### Features

* **FlexGrid:** stories ([#186](https://github.com/telicent-oss/telicent-ds/issues/186)) ([7bba9ab](https://github.com/telicent-oss/telicent-ds/commit/7bba9ab31cecf306d1685e7f698a065b9970b206))


### Bug Fixes

* remove unused header on the user profile content to match current design ([e2d8b47](https://github.com/telicent-oss/telicent-ds/commit/e2d8b4713f5a58a4c2e41d5042a9c311875bc93e))

## [0.13.0](https://github.com/telicent-oss/telicent-ds/compare/v0.12.4-rc3...v0.13.0) (2025-01-16)


### Features

* .release-please-config.json ([#181](https://github.com/telicent-oss/telicent-ds/issues/181)) ([986c858](https://github.com/telicent-oss/telicent-ds/commit/986c858e3f98d7dede28e902cf65352c7a618c60))


### Bug Fixes

* actions/download-artifact@v4 ([#180](https://github.com/telicent-oss/telicent-ds/issues/180)) ([67379dd](https://github.com/telicent-oss/telicent-ds/commit/67379dd3c71adc4d9d8cfb02c8879e480301ae87))
* **package.json:** [TELFE-563] test rdf-libraries ([#166](https://github.com/telicent-oss/telicent-ds/issues/166)) ([6641e6f](https://github.com/telicent-oss/telicent-ds/commit/6641e6fad600741932268195bbdfdff2707c3dbf))
* **test-feature-branch.yml:** +workflow_dispatch ([#178](https://github.com/telicent-oss/telicent-ds/issues/178)) ([ef7f083](https://github.com/telicent-oss/telicent-ds/commit/ef7f0837f11a1caafde86db3b7d68d7dfe3c72ee))


### Miscellaneous Chores

* release 0.13.0 ([#185](https://github.com/telicent-oss/telicent-ds/issues/185)) ([4c4f309](https://github.com/telicent-oss/telicent-ds/commit/4c4f3092873f58f4b823467e692da6ebbc9047ac))

## [0.12.4-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.12.3-rc3...v0.12.4-rc3) (2024-12-06)


### Bug Fixes

* pass name through autocomplete ([14855fd](https://github.com/telicent-oss/telicent-ds/commit/14855fde298530806335514442e52bd549829af3))

## [0.12.3-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.12.2-rc3...v0.12.3-rc3) (2024-12-04)


### Bug Fixes

* add deschdule issue ([4f2c540](https://github.com/telicent-oss/telicent-ds/commit/4f2c540a7d75c9e06fc58f9b05816f7dbb56259c))
* **ApiTypeAheadResponseSchema:** convert exception to console output ([4db1b5d](https://github.com/telicent-oss/telicent-ds/commit/4db1b5d2999827bc4de28574a6993e89f5967ec1))
* **FixedPanels:** black box visibility logic ([e315745](https://github.com/telicent-oss/telicent-ds/commit/e31574529a092f2c7d4e45e9859ac6cffae45379))
* lodash types ([589b6b5](https://github.com/telicent-oss/telicent-ds/commit/589b6b5bb0cd68dc0aefc0f98a080eeb5d47aeac))
* remove debug ([c8cb3c7](https://github.com/telicent-oss/telicent-ds/commit/c8cb3c7769ae26b0c46bf00ca86aac41e6edf2bb))
* TS errors ([0d307f3](https://github.com/telicent-oss/telicent-ds/commit/0d307f3ba9ad4b9d615340cbbc7d398e66dbdcb7))
* typo ([40dec08](https://github.com/telicent-oss/telicent-ds/commit/40dec0829dd1ea3c34926d1bff8e6cc9d1c5c03b))

## [0.12.2-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.12.1-rc3...v0.12.2-rc3) (2024-12-03)


### Bug Fixes

* try exporting as default rather than wildcard ([db6238c](https://github.com/telicent-oss/telicent-ds/commit/db6238cd738b24b667b9e3c6608efa1d17a27626))
* try exporting as default rather than wildcard ([58f90c7](https://github.com/telicent-oss/telicent-ds/commit/58f90c73d0748a687f3378ca6c057ed469941c78))

## [0.12.1-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.12.0-rc3...v0.12.1-rc3) (2024-12-02)


### Bug Fixes

* export fixed panel from surfaces ([f502870](https://github.com/telicent-oss/telicent-ds/commit/f50287047c722be164a8161e3e549f3cfc24b6ce))

## [0.12.0-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.11.0-rc3...v0.12.0-rc3) (2024-12-02)


### Features

* add fixed panel ([842e5fa](https://github.com/telicent-oss/telicent-ds/commit/842e5fafefe8e9ddfc3871a7be440cab906a26ac))


### Bug Fixes

* add pr changes ([19e7610](https://github.com/telicent-oss/telicent-ds/commit/19e761069bbf59c0aadecd6d5a9ca70a226070fe))
* add pr changes ([4bb2e80](https://github.com/telicent-oss/telicent-ds/commit/4bb2e807a7b599e1271790d5507ca4204eb6a97a))

## [0.11.0-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.10.4-rc3...v0.11.0-rc3) (2024-11-21)


### Features

* added listitemtext component ([8886bce](https://github.com/telicent-oss/telicent-ds/commit/8886bce8072e604c0ed17e8320b921558d3a1229))

## [0.10.4-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.10.3-rc3...v0.10.4-rc3) (2024-11-20)


### Bug Fixes

* security fixes ([a71400f](https://github.com/telicent-oss/telicent-ds/commit/a71400f34db45ff904cf7efd503f614069382670))

## [0.10.3-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.10.2-rc3...v0.10.3-rc3) (2024-11-19)


### Bug Fixes

* using renderValue prop ([d4e8255](https://github.com/telicent-oss/telicent-ds/commit/d4e825572ef16120ed2d71db86df4ed372d2486e))

## [0.10.2-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.10.1-rc3...v0.10.2-rc3) (2024-11-19)


### Bug Fixes

* added renderValue prop ([5945fba](https://github.com/telicent-oss/telicent-ds/commit/5945fbacd06dd99977046e4b5e51ab8654781b9e))

## [0.10.1-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.10.0-rc3...v0.10.1-rc3) (2024-11-07)


### Bug Fixes

* add color prop to font awesome icons ([32a7f98](https://github.com/telicent-oss/telicent-ds/commit/32a7f98cf146409dcbeaea2faa9ca9fc1e6f9821))
* **upload-storybook.yml:** Details link ([#154](https://github.com/telicent-oss/telicent-ds/issues/154)) ([bc346a7](https://github.com/telicent-oss/telicent-ds/commit/bc346a73a752fae4ea88d157a77d5d4ddef2313f))

## [0.10.0-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.9.2-rc3...v0.10.0-rc3) (2024-11-06)


### Features

* **button:** extended button props ([8ba3d04](https://github.com/telicent-oss/telicent-ds/commit/8ba3d045dbb812798d7192eb679af839cd2075a3))


### Bug Fixes

* (floating-panel): added usefloatingpanels hook ([88378fe](https://github.com/telicent-oss/telicent-ds/commit/88378fe402449a7fd9ce029bbd0e0a61f65e0716))
* **floating-panel:** handling visibility internally ([bc25d8f](https://github.com/telicent-oss/telicent-ds/commit/bc25d8fa8f6aa51c592fef3b38a76cb113df9cd8))
* **floating-panel:** removed useFloatingPanels hook ([f2fe8c4](https://github.com/telicent-oss/telicent-ds/commit/f2fe8c4622bf9c44a524dd47a78c68ad7a98a43d))
* **security-fixes:** updgraded packages whos deps were causing security issues ([ff80beb](https://github.com/telicent-oss/telicent-ds/commit/ff80beb1cd37b2c62b445c6cb2e94e9952891593))

## [0.9.2-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.9.1-rc3...v0.9.2-rc3) (2024-10-31)


### Bug Fixes

* updated props and added tests ([c66c4a1](https://github.com/telicent-oss/telicent-ds/commit/c66c4a1499ad9b82714f064d085edab42e4b9cd7))

## [0.9.1-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.9.0-rc3...v0.9.1-rc3) (2024-10-29)


### Bug Fixes

* **upload-storybook.yml:** add sb url to gh status ([#142](https://github.com/telicent-oss/telicent-ds/issues/142)) ([d75a4a8](https://github.com/telicent-oss/telicent-ds/commit/d75a4a8b92d305a869f2edeb5406cd3dab3e1973))
* use internal state to manage components ([7bda611](https://github.com/telicent-oss/telicent-ds/commit/7bda611eec90fbe84a395a3d6f14ec2597c3311c))

## [0.9.0-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.8.1-rc3...v0.9.0-rc3) (2024-10-24)


### Features

* created draggable floating panel ([c2503a0](https://github.com/telicent-oss/telicent-ds/commit/c2503a089fe36b4ddd493aeaee2a4988f08cafac))

## [0.8.1-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.8.0-rc3...v0.8.1-rc3) (2024-10-17)


### Bug Fixes

* trigger build ([#135](https://github.com/telicent-oss/telicent-ds/issues/135)) ([5edd396](https://github.com/telicent-oss/telicent-ds/commit/5edd396c9327c061216d75fbec8dc1c01feb7e47))

## [0.8.0-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.7.2-rc3...v0.8.0-rc3) (2024-10-16)


### Features

* added minus circle icon component ([e9a1283](https://github.com/telicent-oss/telicent-ds/commit/e9a128321e53d04a1074ee2359abaff691b117c3))
* created IESType component ([6a09374](https://github.com/telicent-oss/telicent-ds/commit/6a093746a804bd7b1a70aa27d23fd4404ca31e1b))
* creating mini search autocomplete ([0058d1f](https://github.com/telicent-oss/telicent-ds/commit/0058d1f05aa60c64e5db0ebad943c7e0e77d192f))

## [0.7.2-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.7.1-rc3...v0.7.2-rc3) (2024-10-11)


### Bug Fixes

* [TELFE-221] View user profile ([#128](https://github.com/telicent-oss/telicent-ds/issues/128)) ([ed80bf1](https://github.com/telicent-oss/telicent-ds/commit/ed80bf189a72c3ba2f75f8b232e46331cb2ab6ca))

## [0.7.1-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.7.0-rc3...v0.7.1-rc3) (2024-10-08)


### Bug Fixes

* export minisearchbox component ([f94f49d](https://github.com/telicent-oss/telicent-ds/commit/f94f49d150308485173fe9c3e2b750f5631981c8))

## [0.7.0-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.6.4-rc3...v0.7.0-rc3) (2024-10-08)


### Features

* added minisearchbox and popover components ([beae295](https://github.com/telicent-oss/telicent-ds/commit/beae295f106d7cc42fd67686aad6d2b62aaf3358))

## [0.6.4-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.6.3-rc3...v0.6.4-rc3) (2024-09-26)


### Bug Fixes

* pass empty array ([8966e2e](https://github.com/telicent-oss/telicent-ds/commit/8966e2ef8b1c75578701e72d957a9e146e4020ae))

## [0.6.3-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.6.2-rc3...v0.6.3-rc3) (2024-09-26)


### Bug Fixes

* update ontology service dependency ([6cecb51](https://github.com/telicent-oss/telicent-ds/commit/6cecb515e9451acde76c6131727ec68522c64b26))
* update ontology service dependency ([2af0c5a](https://github.com/telicent-oss/telicent-ds/commit/2af0c5a5c3a3b85fec50e0cfdadcd981a1bb4ecc))

## [0.6.2-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.6.1-rc3...v0.6.2-rc3) (2024-09-24)


### Bug Fixes

* export app switch library schema ([71e9d43](https://github.com/telicent-oss/telicent-ds/commit/71e9d43352f5e10ee49f76a3c2bc35a8eb1e96f5))

## [0.6.1-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.6.0-rc3...v0.6.1-rc3) (2024-09-23)


### Bug Fixes

* Tweak modal and version ([#108](https://github.com/telicent-oss/telicent-ds/issues/108)) ([7fa5d05](https://github.com/telicent-oss/telicent-ds/commit/7fa5d053372f4b34ec7c7a0a948c05275c7ce63c))

## [0.6.0-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.5.1-rc3...v0.6.0-rc3) (2024-09-19)


### Features

* **v1 Modal:** added ([#106](https://github.com/telicent-oss/telicent-ds/issues/106)) ([4777719](https://github.com/telicent-oss/telicent-ds/commit/477771943bcaab1d6f248961adf944f1b3861cec))

## [0.5.1-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.5.0-rc3...v0.5.1-rc3) (2024-09-17)


### Bug Fixes

* **appswitch:** add width to link ([c6df14c](https://github.com/telicent-oss/telicent-ds/commit/c6df14cf66dc5f380650f3e55aad2614a451ff2d))
* export appswitch and appbar types ([5552c19](https://github.com/telicent-oss/telicent-ds/commit/5552c1919fb5424555301f045cb1692b38c40e4f))

## [0.5.0-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.4.0-rc3...v0.5.0-rc3) (2024-09-17)


### Features

* app switch component ([637b2ed](https://github.com/telicent-oss/telicent-ds/commit/637b2ed2f724b28b4e2f90911b4b4c468ff86a5a))


### Bug Fixes

* **v1 Text:** added coverage ([#89](https://github.com/telicent-oss/telicent-ds/issues/89)) ([bd07a4a](https://github.com/telicent-oss/telicent-ds/commit/bd07a4ad8e71165c2a057f3397d85d26215fac8d))

## [0.4.0-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.3.0-rc3...v0.4.0-rc3) (2024-08-30)


### Features

* added user profile content component ([5a5c472](https://github.com/telicent-oss/telicent-ds/commit/5a5c47218910f43fc62d062ef3e7a26ff77ef4aa))


### Bug Fixes

* **build-storybook:** imports ([3f0b3c1](https://github.com/telicent-oss/telicent-ds/commit/3f0b3c1ba4f9343635a8b008d66802e01a06a96a))

## [0.3.0-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.2.0-rc3...v0.3.0-rc3) (2024-08-22)


### Features

* added bin icon ([bac5318](https://github.com/telicent-oss/telicent-ds/commit/bac53181bc1068aff4a7bf0de58bc909eae3dba4))
* added components which are needed for saved searches feature ([480bcc0](https://github.com/telicent-oss/telicent-ds/commit/480bcc08dac645029349072a6da4ced8294ec6ef))
* added graph orange palette ([3b99981](https://github.com/telicent-oss/telicent-ds/commit/3b99981796ae8fe4e854ef0ee4cc7edb9c708eea))

## [0.2.0-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.1.6-rc3...v0.2.0-rc3) (2024-08-13)


### Features

* added doucment pink theme for saved searches feature ([49715ea](https://github.com/telicent-oss/telicent-ds/commit/49715eaaa28ca7735c27e6ce71de9060252ec08d))
* made updates to components used in user portal app ([d802dff](https://github.com/telicent-oss/telicent-ds/commit/d802dff9c8daaf354e4cfe3f9b8d888c95f48c09))
* updates to theme to accomodate user portal app ([27bf0b2](https://github.com/telicent-oss/telicent-ds/commit/27bf0b237d9505c1ede871736089362b5aa48280))


### Bug Fixes

* exporting uitheme type ([5c428e9](https://github.com/telicent-oss/telicent-ds/commit/5c428e9b0fdac30ed1bf2d710511c4edad33b7fe))

## [0.1.6-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.1.5-rc3...v0.1.6-rc3) (2024-08-05)


### Bug Fixes

* bump dependency versions ([7b1fd2c](https://github.com/telicent-oss/telicent-ds/commit/7b1fd2c53f286e8c5b3d0cb70c7f6f4563d09957))

## [0.1.5-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.1.4-rc3...v0.1.5-rc3) (2024-07-19)


### Bug Fixes

* **build-package:** added node version to configure node step ([30196b0](https://github.com/telicent-oss/telicent-ds/commit/30196b01d5efeb13482d288780070bb4cadcdd15))

## [0.1.4-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.1.3-rc3...v0.1.4-rc3) (2024-07-18)


### Bug Fixes

* **vuln:** [TELFE-336] nth-check ([7d82f86](https://github.com/telicent-oss/telicent-ds/commit/7d82f86532e8b5566f13283fe8c27fcb89511918))

## [0.1.3-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.1.2-rc3...v0.1.3-rc3) (2024-06-25)


### Bug Fixes

* findIcon can now handle uris which start with 'http://telicent.io/ontology/' ([ad37c5c](https://github.com/telicent-oss/telicent-ds/commit/ad37c5c5ad8a3bf8641845dcb4b8acdedcf8843a))
* **typography:** Added fonts to ui theme provider ([6fe1327](https://github.com/telicent-oss/telicent-ds/commit/6fe1327cd2e07588d68304abc49ef63ee9378e2a))

## [0.1.2-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.1.1-rc3...v0.1.2-rc3) (2024-06-03)


### Bug Fixes

* **Button:** updates to button styles ([520ac95](https://github.com/telicent-oss/telicent-ds/commit/520ac9595353e389afb8693c7379d550425faaa0))

## [0.1.1-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.1.0-rc3...v0.1.1-rc3) (2024-05-31)


### Bug Fixes

* Minor tweaks to Text, SearchBox, AppChrome and UIThemeProvider components ([fb8a954](https://github.com/telicent-oss/telicent-ds/commit/fb8a9549fba2148f57324e4c08a2d746db9096a0))

## [0.1.0-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.0.3-rc3...v0.1.0-rc3) (2024-05-29)


### Features

* Added version 1 components ([f8a0d1a](https://github.com/telicent-oss/telicent-ds/commit/f8a0d1a5c5ef3a0e08aa4ffae99b7e8e80a6b4ec))

## [0.0.3-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.0.2-rc3...v0.0.3-rc3) (2024-03-27)


### Bug Fixes

* add extra drag ([90a469a](https://github.com/telicent-oss/telicent-ds/commit/90a469a34c8d0aabb0d80c9affa133796461adb9))
* adding testing and fixing storybook ([bd8028c](https://github.com/telicent-oss/telicent-ds/commit/bd8028c22b28422ccf424c90f807c613c36e3876))
* changed icon back to delete icon ([3dc8c15](https://github.com/telicent-oss/telicent-ds/commit/3dc8c158f5ae16c6de52960fb7ebfcc127bf22e3))
* filter colour changes ([c1e0d57](https://github.com/telicent-oss/telicent-ds/commit/c1e0d57b62dd7037c261af75b4f3629a9061901b))
* **Icon.tsx:** Allow otherProps to be added to component ([17674f3](https://github.com/telicent-oss/telicent-ds/commit/17674f32edb73a74b47fdb6bd06b07086aa263fd))
* **package.json:** update package.json ([6fbdd60](https://github.com/telicent-oss/telicent-ds/commit/6fbdd60f972d50177dc395699ddc217ff2426d6f))
* resolved conflicts and retested ([96312c6](https://github.com/telicent-oss/telicent-ds/commit/96312c67bdce156e1615b3ae07e93f25f5b5ccc4))
* trigger build ([b4d0c14](https://github.com/telicent-oss/telicent-ds/commit/b4d0c14b8eaac92478e37dd4f2a3352f275a40a8))

## [0.0.2-rc3](https://github.com/telicent-oss/telicent-ds/compare/v0.0.2-rc2...v0.0.2-rc3) (2024-03-20)


### Miscellaneous Chores

* prerelease ([f943fb9](https://github.com/telicent-oss/telicent-ds/commit/f943fb9467deb662fd03e4bba48f16c312f1da3d))

## [0.0.2-rc2](https://github.com/telicent-oss/telicent-ds/compare/v0.0.2-rc1...v0.0.2-rc2) (2024-03-20)


### Bug Fixes

* **publish-release-candidate.yml:** npm token ([#35](https://github.com/telicent-oss/telicent-ds/issues/35)) ([e9f09a5](https://github.com/telicent-oss/telicent-ds/commit/e9f09a532caf99d3deedd2de0ba78343d0e15c9b))
* **publish-release-candidate.yml:** npm token ([#35](https://github.com/telicent-oss/telicent-ds/issues/35)) ([51ed1a4](https://github.com/telicent-oss/telicent-ds/commit/51ed1a44e7ebf0048ba42d1afe7ec5b4630d4e3d))


### Miscellaneous Chores

* prepublish ([e9f09a5](https://github.com/telicent-oss/telicent-ds/commit/e9f09a532caf99d3deedd2de0ba78343d0e15c9b))

## [0.0.2-rc1](https://github.com/telicent-oss/telicent-ds/compare/v0.0.1...v0.0.2-rc1) (2024-03-20)


### Bug Fixes

* expand and reset ([6bbafd7](https://github.com/telicent-oss/telicent-ds/commit/6bbafd716567ec5bbe5a001fbc638722a0799abd))


### Miscellaneous Chores

* prerelease ([be0808b](https://github.com/telicent-oss/telicent-ds/commit/be0808b6999a311837cd7640a3276de0ebe20a36))


### Continuous Integration

* set npmrc token ([aa84fd2](https://github.com/telicent-oss/telicent-ds/commit/aa84fd2e10ea5197d1b8e0929fbc46f65c3fe01e))

## [0.0.1](https://github.com/telicent-oss/telicent-ds/compare/v0.0.1...v0.0.1) (2024-03-06)


### Continuous Integration

* set npmrc token ([aa84fd2](https://github.com/telicent-oss/telicent-ds/commit/aa84fd2e10ea5197d1b8e0929fbc46f65c3fe01e))

## [0.0.1](https://github.com/telicent-oss/telicent-ds/compare/v0.0.1...v0.0.1) (2024-03-06)


### Bug Fixes

* initial commit ([290cf46](https://github.com/telicent-oss/telicent-ds/commit/290cf465aa285e408e5c0fa8053ae9ecabe03d2d))


### Miscellaneous Chores

* release 0.0.1 ([ae2f6f3](https://github.com/telicent-oss/telicent-ds/commit/ae2f6f3c06fe6575c080a8ac24b0505f529e3d59))
