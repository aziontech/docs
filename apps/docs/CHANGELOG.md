# Changelog

## [2.14.0](https://github.com/aziontech/docs/compare/docs-v2.13.0...docs-v2.14.0) (2026-12-21)


### Features

* **durable-objects:** add the Durable Objects section in en and pt-br ([#2834](https://github.com/aziontech/docs/issues/2834)) ([829fcc7](https://github.com/aziontech/docs/commit/829fcc7441cb466354d3b5dc67e79471c7689f6b))
* **object-storage:** add the API v6 pages of the Object Storage section ([#2830](https://github.com/aziontech/docs/issues/2830)) ([e1a4baa](https://github.com/aziontech/docs/commit/e1a4baaea72bf4956f0b8052d90976c7814cbc9c))


### Bug Fixes

* **certificate-manager:** document ecc_384 as the key default, rsa_3072, and the Console CSR ([#2832](https://github.com/aziontech/docs/issues/2832)) ([8a4dd91](https://github.com/aziontech/docs/commit/8a4dd91b53b7b2d4eb362a8f2721d1a6301b7233))
* **cli:** list rsa_3072 and the ecc_384 CSR default for --key-algorithm ([#2833](https://github.com/aziontech/docs/issues/2833)) ([b166dbb](https://github.com/aziontech/docs/commit/b166dbbef8a7d97b5d0102eae24234686f172fd7))
* **compliance:** state that the SOC 3 report is not public ([#2836](https://github.com/aziontech/docs/issues/2836)) ([c96bf2f](https://github.com/aziontech/docs/commit/c96bf2fa02e19a8ade216aa8dc65c93ed30e4287))
* **console:** finish the Azion Console 2.28 updates on Real-Time Metrics, Connectors, and the v6 deploy steps ([#2828](https://github.com/aziontech/docs/issues/2828)) ([de24e1c](https://github.com/aziontech/docs/commit/de24e1c37cb38bc2d1b95d0f59557fe4b5622aa2))
* **docs:** correct the account pages from tested IAM behavior and use workloadMetrics in the Grafana guide ([#2826](https://github.com/aziontech/docs/issues/2826)) ([a210def](https://github.com/aziontech/docs/commit/a210def2b21419d1eab86e74167d010ba6fadb21))
* **object-storage:** state the billing class of each S3 operation and Azion API route in v4 and v6 ([#2838](https://github.com/aziontech/docs/issues/2838)) ([34e1364](https://github.com/aziontech/docs/commit/34e1364b1609158bc79fd2e1af8d965339f13483))
* **pricing:** show Functions Compute Time per hour ([#2839](https://github.com/aziontech/docs/issues/2839)) ([7e3861a](https://github.com/aziontech/docs/commit/7e3861a91f63ae57570040e9eda8f16aaf782345))
* **real-time-events:** name filter fields by their Console label and correct the Console behavior a live check contradicted ([#2837](https://github.com/aziontech/docs/issues/2837)) ([8a77f4e](https://github.com/aziontech/docs/commit/8a77f4e49d0c2f8c1d2934c3efb36160dd716d65))
* **search:** keep the Algolia reindex from duplicating records when an upload is retried ([#2831](https://github.com/aziontech/docs/issues/2831)) ([f5ba657](https://github.com/aziontech/docs/commit/f5ba65727dd1a4d7ae44fae3bfa6fc144d5033cb))
* **sql-database:** document how the SQL library reports errors and orders statements inside a Function ([#2835](https://github.com/aziontech/docs/issues/2835)) ([aee76c9](https://github.com/aziontech/docs/commit/aee76c98fecbe18bed7cd17b75094cb4231b06bb))


### Documentation

* **real-time-events:** add the Threat Activity terms and three Console symptoms to the reference pages ([#2829](https://github.com/aziontech/docs/issues/2829)) ([d392b9f](https://github.com/aziontech/docs/commit/d392b9fd5051cb742ca753e53c376b8b9c22f4cb))

## [2.13.0](https://github.com/aziontech/docs/compare/docs-v2.12.0...docs-v2.13.0) (2026-12-15)


### Features

* **applications:** add an optional Firewall stage to the Applications quickstart v6 ([#2806](https://github.com/aziontech/docs/issues/2806)) ([a339526](https://github.com/aziontech/docs/commit/a33952698d2d9645bdd36f1484ffd898c2f86e39))
* **cache:** add the API v6 guide to change the cache TTL through staging ([#2805](https://github.com/aziontech/docs/issues/2805)) ([10ef970](https://github.com/aziontech/docs/commit/10ef970dc671f9c5a7f9d2c58b646fd1c7b0ab04))
* **certificate-manager:** add the API v6 pages of the Certificate Manager section ([#2804](https://github.com/aziontech/docs/issues/2804)) ([5b02e6b](https://github.com/aziontech/docs/commit/5b02e6b008241a2d1611c82041e26086b05aa927))
* **firewall:** add the API v6 pages of the Firewall section ([#2802](https://github.com/aziontech/docs/issues/2802)) ([54f1f09](https://github.com/aziontech/docs/commit/54f1f09983c77483cc5dd6296d96ba41f12b4b85))
* **functions:** add the API v6 guide to manage Variables and secrets per Environment ([#2811](https://github.com/aziontech/docs/issues/2811)) ([da50407](https://github.com/aziontech/docs/commit/da50407e248d9a0fd86266f4d550ddfafdf213d6))
* **fundamentals:** add the API v6 skew protection page ([#2807](https://github.com/aziontech/docs/issues/2807)) ([3eb7013](https://github.com/aziontech/docs/commit/3eb70138b6fb545080027af7148eb3e1aa2b56af))
* **fundamentals:** add the Platform resources page ([#2823](https://github.com/aziontech/docs/issues/2823)) ([965fd91](https://github.com/aziontech/docs/commit/965fd91e2bb14dfc8f82389fd977cf978a249760))
* **guides:** add the API v6 guide to preview changes on a restricted URL ([#2812](https://github.com/aziontech/docs/issues/2812)) ([8322181](https://github.com/aziontech/docs/commit/832218140a2a7f3f83eeca593acab8b49c102dae))
* **guides:** add the API v6 guides to promote a reviewed Release to production and undo a change ([#2819](https://github.com/aziontech/docs/issues/2819)) ([3beacb5](https://github.com/aziontech/docs/commit/3beacb51944c1cff3bf33fd1f2e9c200af7da308))
* **guides:** add the API v6 guides to update production in one step and update several sites with one deploy ([#2821](https://github.com/aziontech/docs/issues/2821)) ([d3de84d](https://github.com/aziontech/docs/commit/d3de84dfc1258a9cca34e555fb0ab04f9edd6a48))
* **real-time-events:** add the Console view, Azion Query Language, and predefined sessions pages ([#2796](https://github.com/aziontech/docs/issues/2796)) ([ab1ebf2](https://github.com/aziontech/docs/commit/ab1ebf27a5bc8d338d2b7b28d83471801cc6cf9c))
* **waf:** add the attack lists reference and guide, and cover them on the WAF pages ([#2813](https://github.com/aziontech/docs/issues/2813)) ([0b21063](https://github.com/aziontech/docs/commit/0b21063c23f6a1b1f10ba48fb81c5130958103ea))
* **workloads:** add the API v6 pages of the Workloads section ([#2797](https://github.com/aziontech/docs/issues/2797)) ([23c5c99](https://github.com/aziontech/docs/commit/23c5c9974c7687dbe09c6cd15ca5f7c9a27b8928))


### Bug Fixes

* **cli:** cover the empty storage folder, the 404 that persists, and the second address in CLI troubleshooting ([#2810](https://github.com/aziontech/docs/issues/2810)) ([701b0e2](https://github.com/aziontech/docs/commit/701b0e2b64c97897728ee8c611fb0ab4a04caaff))
* **data-stream:** cover both Azion Console views when confirming a delivery ([#2816](https://github.com/aziontech/docs/issues/2816)) ([aee6137](https://github.com/aziontech/docs/commit/aee6137335735086f12ffedcb99a5cf90ff6edf6))
* **firewall:** cover both Azion Console views when reading WAF, Bot Manager, and SIEM records ([#2817](https://github.com/aziontech/docs/issues/2817)) ([6f37e56](https://github.com/aziontech/docs/commit/6f37e56e2585956a2d156b5feffe666d858672dd))
* **functions:** cover both Azion Console views when reading Real-Time Events ([#2818](https://github.com/aziontech/docs/issues/2818)) ([f4d716f](https://github.com/aziontech/docs/commit/f4d716fe45e37b55d46b23607ff68cbceb513f65))
* **fundamentals:** list each error code once in the Deployments and Releases tables ([#2800](https://github.com/aziontech/docs/issues/2800)) ([05a4d11](https://github.com/aziontech/docs/commit/05a4d11b0e770c5f6c40e10eecec498b15f849fd))
* **fundamentals:** make Azion the subject of the deploy model and correct its pages against the API ([#2824](https://github.com/aziontech/docs/issues/2824)) ([ba66406](https://github.com/aziontech/docs/commit/ba664065f4c68e22160cf58b6e07636cc3222a7f))
* **real-time-events:** cover both Azion Console views in the section pages and guides ([#2799](https://github.com/aziontech/docs/issues/2799)) ([501f637](https://github.com/aziontech/docs/commit/501f637d57dd118ed20d28d818f49b093e3c1943))
* **real-time-events:** say that like needs % to find a value inside a field ([#2820](https://github.com/aziontech/docs/issues/2820)) ([7b394d1](https://github.com/aziontech/docs/commit/7b394d197e09f22d11d1340a86bbfcb6b3ea62ba))


### Documentation

* **console:** cover the December Azion Console changes on Real-Time Metrics, Connectors, sign-in, sign-up, and API v6 releases ([#2815](https://github.com/aziontech/docs/issues/2815)) ([6c38aa9](https://github.com/aziontech/docs/commit/6c38aa9e2c5ab0750140eb75c6a91bed12436215))
* **release-notes:** add the December 9, 11, and 14, 2026 releases of Azion Console and WAF ([#2814](https://github.com/aziontech/docs/issues/2814)) ([8803185](https://github.com/aziontech/docs/commit/880318576345cfe0336533e339bcc16b0759fd3c))
* **runtime:** document the fetch 502 response and the body read error ([#2809](https://github.com/aziontech/docs/issues/2809)) ([5ec9f83](https://github.com/aziontech/docs/commit/5ec9f830232b3b1accc54dc2981b9d695cde5397))
* **style-guide:** add the three readers, the platform as subject, and the effect wording rules ([#2822](https://github.com/aziontech/docs/issues/2822)) ([5eec397](https://github.com/aziontech/docs/commit/5eec39707d8a577ffc1c3527c5ded3eea6c490a3))

## [2.12.0](https://github.com/aziontech/docs/compare/docs-v2.11.0...docs-v2.12.0) (2026-12-11)


### Features

* **applications:** add the API v6 pages of the Applications section ([#2781](https://github.com/aziontech/docs/issues/2781)) ([ed71a76](https://github.com/aziontech/docs/commit/ed71a7609142a13ec8e624fae0abed86642235e8))
* **connectors:** add the API v6 pages of the Connectors section ([#2785](https://github.com/aziontech/docs/issues/2785)) ([1ca7668](https://github.com/aziontech/docs/commit/1ca7668dfb7c7598f13bd083b044613487d3cd9b))
* **custom-pages:** add the API v6 pages of the Custom Pages section ([#2782](https://github.com/aziontech/docs/issues/2782)) ([3054053](https://github.com/aziontech/docs/commit/3054053b3a04e42fc42275d001a608642e64d5aa))
* **functions:** add the API v6 pages of the Functions section ([#2789](https://github.com/aziontech/docs/issues/2789)) ([44d88fa](https://github.com/aziontech/docs/commit/44d88faba0c82fce9bb14b59d7927defb17ac6ea))
* **fundamentals:** add the API v6 Environments reference page ([#2793](https://github.com/aziontech/docs/issues/2793)) ([745f059](https://github.com/aziontech/docs/commit/745f059a86b948e1f9cfa99d71320b8b382bb0e8))
* **fundamentals:** add the API v6 gap notices and the API v6 Buckets and objects page ([#2794](https://github.com/aziontech/docs/issues/2794)) ([cc20669](https://github.com/aziontech/docs/commit/cc2066913dd1ae3656983cec56bbd3a793631147))
* **fundamentals:** add the What changes in API v6 page ([#2792](https://github.com/aziontech/docs/issues/2792)) ([eabf574](https://github.com/aziontech/docs/commit/eabf574729d2b1056009a365df40a664bb7c4c34))
* **real-time-events:** add the Threat Activity reference, concept, and investigation guide ([#2795](https://github.com/aziontech/docs/issues/2795)) ([09d0579](https://github.com/aziontech/docs/commit/09d05791104899273a90200e7ab0a14e59fa20a3))


### Bug Fixes

* **agent-setup:** correct the MCP auth note and the deploy check in the setup prompt ([#2787](https://github.com/aziontech/docs/issues/2787)) ([be4cb72](https://github.com/aziontech/docs/commit/be4cb724a6cae9c0f1a17b376fa48295b3673837))
* **agent-setup:** point the agent at the API version of the account ([#2786](https://github.com/aziontech/docs/issues/2786)) ([f711e07](https://github.com/aziontech/docs/commit/f711e0700537580adce73c3c3db35dc8930c229f))
* **cli:** document the flags that Azion CLI now honors ([#2779](https://github.com/aziontech/docs/issues/2779)) ([f76eaba](https://github.com/aziontech/docs/commit/f76eaba8705b6659996736b3759101b67fa5c4dc))
* **console:** describe Creation Center in the create and import guides ([#2783](https://github.com/aziontech/docs/issues/2783)) ([055dc25](https://github.com/aziontech/docs/commit/055dc253b8fd9556db4f1e49558faf86750abfeb))
* **functions:** say when the execution environment of a Function locks ([#2791](https://github.com/aziontech/docs/issues/2791)) ([0c8acbc](https://github.com/aziontech/docs/commit/0c8acbc7c34690ba4b525b91e2950a5e8a5870f2))
* **nav:** keep a nested node in the v6 menu when its page has a v6 counterpart ([#2784](https://github.com/aziontech/docs/issues/2784)) ([636e10b](https://github.com/aziontech/docs/commit/636e10b09dbace1ae50b795f01f1c6bbbd9543c3))
* **nav:** open the API v6 page for a reader who chose API v6 ([#2790](https://github.com/aziontech/docs/issues/2790)) ([a9605a8](https://github.com/aziontech/docs/commit/a9605a883ca15596cf64d8c597aaabadb3e7c6e9))


### Documentation

* **fundamentals:** add what a Release carries and the Console names to the API v6 deploy model ([#2788](https://github.com/aziontech/docs/issues/2788)) ([9c9dbb9](https://github.com/aziontech/docs/commit/9c9dbb91f87c4af66293f909a802121e187cb6ab))

## [2.11.0](https://github.com/aziontech/docs/compare/docs-v2.10.3...docs-v2.11.0) (2026-12-07)


### Features

* **fundamentals:** add the API v6 deploy model with versions, Deployments, and Releases ([#2771](https://github.com/aziontech/docs/issues/2771)) ([0065e78](https://github.com/aziontech/docs/commit/0065e78eea9733a7f0f78930a06245e3d8e91f44))
* **fundamentals:** complete the API v6 deploy model pages ([#2775](https://github.com/aziontech/docs/issues/2775)) ([a803c09](https://github.com/aziontech/docs/commit/a803c091a5f42d777d596a40dabf551fd9231501))
* **guides:** add the pre-built single-page app guide for API v4 and v6 ([#2776](https://github.com/aziontech/docs/issues/2776)) ([d5d52bb](https://github.com/aziontech/docs/commit/d5d52bb5b282e169e48a78ac210d19cfde7de03e))


### Bug Fixes

* **agent-setup:** send the agent to the right deploy flow and have it verify the result ([#2774](https://github.com/aziontech/docs/issues/2774)) ([cc5e84a](https://github.com/aziontech/docs/commit/cc5e84a8c9c46528ea2a599d0e0c1e1ffd715635))
* **agent-setup:** size the MCP servers table columns to their content ([#2777](https://github.com/aziontech/docs/issues/2777)) ([56723ab](https://github.com/aziontech/docs/commit/56723ab6d0c2e49153a85505ae601c9c2a9bc972))
* **api:** explain the account API version and error 10111 ([#2773](https://github.com/aziontech/docs/issues/2773)) ([2395084](https://github.com/aziontech/docs/commit/2395084eafd61793a2d95a9cba76a209ae26ec27))
* **cli:** show the addresses that azion deploy prints on each API version ([#2769](https://github.com/aziontech/docs/issues/2769)) ([85c824a](https://github.com/aziontech/docs/commit/85c824a80d81e679330eb73f95919a36c54a83dc))

## [2.10.3](https://github.com/aziontech/docs/compare/docs-v2.10.2...docs-v2.10.3) (2026-12-04)


### Documentation

* **aeo:** link the image use case and add a SIEM endpoint table ([#2764](https://github.com/aziontech/docs/issues/2764)) ([268ed4a](https://github.com/aziontech/docs/commit/268ed4adfd2566e0b8b1b7ec29a1de075d9568ff))
* **cli:** put the install command first on the CLI overview ([#2766](https://github.com/aziontech/docs/issues/2766)) ([1aa3be7](https://github.com/aziontech/docs/commit/1aa3be77fe3ba7b05fe710345fc28476c9503f51))
* **style-guide:** show the install first and open on the kind of tool on developer-tool Overviews ([#2767](https://github.com/aziontech/docs/issues/2767)) ([c6e5cc7](https://github.com/aziontech/docs/commit/c6e5cc7b3508c7ec9239aaed4292a376f492b07d))

## [2.10.2](https://github.com/aziontech/docs/compare/docs-v2.10.1...docs-v2.10.2) (2026-12-03)


### Bug Fixes

* **support:** review the Support section against the Terms of Service and the Support page ([#2761](https://github.com/aziontech/docs/issues/2761)) ([eb7c3b5](https://github.com/aziontech/docs/commit/eb7c3b5fff1d0399db2e3e642fe7abe6d9efc4cc))

## [2.10.1](https://github.com/aziontech/docs/compare/docs-v2.10.0...docs-v2.10.1) (2026-12-03)


### Bug Fixes

* **api:** keep the API quickstart to the API only ([#2758](https://github.com/aziontech/docs/issues/2758)) ([0f305a4](https://github.com/aziontech/docs/commit/0f305a41bb60a7df915b34085ab6a7c86ded0740))

## [2.10.0](https://github.com/aziontech/docs/compare/docs-v2.9.0...docs-v2.10.0) (2026-12-03)


### Features

* **api:** add the API v6 page of Azion API ([#2749](https://github.com/aziontech/docs/issues/2749)) ([16543f8](https://github.com/aziontech/docs/commit/16543f8d1d2bce22da422603077d6a0937cca483))
* **guides:** add a how-to that reads a Function and its Function Instances with the API ([#2747](https://github.com/aziontech/docs/issues/2747)) ([0d5f0e2](https://github.com/aziontech/docs/commit/0d5f0e2f2ce9a8028b9c731a4c88f39e40d76db1))


### Bug Fixes

* **ai-inference:** fill the catalog gaps and add model responses from live calls ([#2735](https://github.com/aziontech/docs/issues/2735)) ([8d3970e](https://github.com/aziontech/docs/commit/8d3970e6977eab8ddb0521e6feb88ce0ebd62766))
* **api:** correct the API v6 pages against the live API ([#2754](https://github.com/aziontech/docs/issues/2754)) ([e164fec](https://github.com/aziontech/docs/commit/e164fec0a65598437519482c170e7603121c1b23))
* **connectors:** use the current + Connector label of Azion Console ([#2745](https://github.com/aziontech/docs/issues/2745)) ([d91c7d2](https://github.com/aziontech/docs/commit/d91c7d2b993611603204652f7c15b35c8a89ae82))
* **devtools:** test the open devtools questions against the product and correct the pages ([#2733](https://github.com/aziontech/docs/issues/2733)) ([cf6c4dd](https://github.com/aziontech/docs/commit/cf6c4dd26832edf02ec28ec1713788b36de6ffa2))
* **docs:** correct contradictions with tested product behavior across 21 pages ([#2728](https://github.com/aziontech/docs/issues/2728)) ([218d50f](https://github.com/aziontech/docs/commit/218d50f1a150e6f023d61f449c64b882dcb8ec0b))
* **docs:** test the round 2 product questions and correct the pages ([#2729](https://github.com/aziontech/docs/issues/2729)) ([bf3ead8](https://github.com/aziontech/docs/commit/bf3ead8cf28e4be606393eca882bf5e3ca0c6712))
* **functions:** test the Functions section against the product and correct the pages ([#2756](https://github.com/aziontech/docs/issues/2756)) ([e1a9a9e](https://github.com/aziontech/docs/commit/e1a9a9e50c38b3ed4421534b9003100d0b181a92))
* **graphql:** add the missing Applications usage queries and give computeTime in seconds ([#2739](https://github.com/aziontech/docs/issues/2739)) ([f30e040](https://github.com/aziontech/docs/commit/f30e040c0549a6a65420f1a9ed16ba01d1815b60))
* **kv-store:** test the KV Store section against the product and correct the pages ([#2748](https://github.com/aziontech/docs/issues/2748)) ([09c0878](https://github.com/aziontech/docs/commit/09c0878e1ac6125fd7a4afc99425a2ecbf4eb919))
* **marketplace:** correct integration arguments, install flow and template versions from tests ([#2730](https://github.com/aziontech/docs/issues/2730)) ([f341d1f](https://github.com/aziontech/docs/commit/f341d1f24cee2c2d77c2854332a0431e3315135f))
* **marketplace:** review the Marketplace section and its guides against the Console ([#2755](https://github.com/aziontech/docs/issues/2755)) ([6952f1a](https://github.com/aziontech/docs/commit/6952f1a6a6dde680d580ddbfa71e85934a528fc3))
* **nav:** move Pricing and Changelog to the section level in Edge Pulse, Real-Time Events, and Real-Time Metrics ([#2725](https://github.com/aziontech/docs/issues/2725)) ([398d8ec](https://github.com/aziontech/docs/commit/398d8ecf0b5cd6ee5313315b605bcba44b257640))
* **sql-database:** test the SQL Database section against the product and correct the pages ([#2726](https://github.com/aziontech/docs/issues/2726)) ([011ff9c](https://github.com/aziontech/docs/commit/011ff9c99f1aac2fe7681c0dfae3dd40bdc44047))
* **support:** match the ticket form and the Console help path to what they show today ([#2731](https://github.com/aziontech/docs/issues/2731)) ([68bd546](https://github.com/aziontech/docs/commit/68bd546f32bef7d4bcbe3926702e961b953e116b))
* **tutorials:** match two Console labels in the Cache tutorial to what the Console shows ([#2738](https://github.com/aziontech/docs/issues/2738)) ([5386adb](https://github.com/aziontech/docs/commit/5386adbad70effd9f33e6423481c0662f68184ed))
* **use-cases:** align propagation times with the Firewall table ([#2746](https://github.com/aziontech/docs/issues/2746)) ([3dad06b](https://github.com/aziontech/docs/commit/3dad06b3c89d668db5a84a67ccbd125d85bab37e))
* **use-cases:** review the Use Cases section against main and the reference pages ([#2752](https://github.com/aziontech/docs/issues/2752)) ([f9c18b0](https://github.com/aziontech/docs/commit/f9c18b09e446d3e8c4da252c3bad4c51b8eaf1ba))
* **versions:** remove the version notices that the version select replaces ([#2724](https://github.com/aziontech/docs/issues/2724)) ([2579bbf](https://github.com/aziontech/docs/commit/2579bbfb9b0d8652cf70000d9a89d7a53a58e1e0))


### Documentation

* **architectures:** rewrite twelve reference architectures, add the tool-calling agent, and place architectures under Use Cases ([#2734](https://github.com/aziontech/docs/issues/2734)) ([d7c1256](https://github.com/aziontech/docs/commit/d7c125667a2583293cb9410acf009b6141fcbc9a))
* **devtools:** update the pages that the November 2026 releases changed ([#2751](https://github.com/aziontech/docs/issues/2751)) ([3b60278](https://github.com/aziontech/docs/commit/3b60278992527a2715a95925aa12f825840d2a7b))
* **marketplace:** align the templates reference with the catalog and drop the edge prefix from template guides ([#2741](https://github.com/aziontech/docs/issues/2741)) ([872cfd8](https://github.com/aziontech/docs/commit/872cfd8a1d80647cef19cd118e6566a7035e8215))
* **orchestrator:** update the CLI version and headings on the run-scripts guides ([#2740](https://github.com/aziontech/docs/issues/2740)) ([c5bc51a](https://github.com/aziontech/docs/commit/c5bc51a382817bf6bcc080cb8c894252a9a93e3c))
* **release-notes:** add the November 2026 releases of Azion CLI, Terraform Provider, DevTools, and Azion Console ([#2750](https://github.com/aziontech/docs/issues/2750)) ([d8c4a16](https://github.com/aziontech/docs/commit/d8c4a1669869d455ef8d163c1110c9c2b74948bc))
* **release-notes:** add the November 27, 2026 preview of API v6 ([#2753](https://github.com/aziontech/docs/issues/2753)) ([3d20a69](https://github.com/aziontech/docs/commit/3d20a6980b8a860aff962ebe30a6cd63fb0b3955))
* **runtime:** reshape the handler and AI references and correct ctx.args in bundled code ([#2742](https://github.com/aziontech/docs/issues/2742)) ([77d9295](https://github.com/aziontech/docs/commit/77d9295b05d35b7384349f24f9e1fac2aec1ce06))
* **style-guide:** add the JSON Lines rule in Portuguese and align the alternatives rule ([#2743](https://github.com/aziontech/docs/issues/2743)) ([6893403](https://github.com/aziontech/docs/commit/6893403bc555756167c8f2484536e8af730163e6))
* **terminology:** finish retiring Edge Node, module, and add-on ([#2732](https://github.com/aziontech/docs/issues/2732)) ([fd48b2e](https://github.com/aziontech/docs/commit/fd48b2e27bc1ed831e3699d095af3d20cd43c776))

## [2.9.0](https://github.com/aziontech/docs/compare/docs-v2.8.0...docs-v2.9.0) (2026-11-30)


### Features

* **style-guide:** add the rules for documenting platform versions ([#2716](https://github.com/aziontech/docs/issues/2716)) ([fc5aaf8](https://github.com/aziontech/docs/commit/fc5aaf8f5b78cd4b3c2cb460cf29e7e8c22c9ba9))


### Bug Fixes

* **data-stream:** test the Data Stream section against the product and correct the pages ([#2714](https://github.com/aziontech/docs/issues/2714)) ([0b1ab48](https://github.com/aziontech/docs/commit/0b1ab48679f14e453d0a093a186624ac14656bb7))
* **edge-dns:** test the Edge DNS section against the product and correct the pages ([#2710](https://github.com/aziontech/docs/issues/2710)) ([b631472](https://github.com/aziontech/docs/commit/b6314723b7ed9f190d66afe6db5d6434e6e06537))
* **edge-pulse:** test the Overview against the product and rebuild it ([#2717](https://github.com/aziontech/docs/issues/2717)) ([e0c6dec](https://github.com/aziontech/docs/commit/e0c6decfebf8ed16f3fab4320da3db9ae087eda2))
* **edge-pulse:** test the Quickstart and How it works against the product and rebuild them ([#2720](https://github.com/aziontech/docs/issues/2720)) ([1f5eb4d](https://github.com/aziontech/docs/commit/1f5eb4de8fa105cf0be182af8d369e229d1682a9))
* **object-storage:** test the Object Storage section against the product and correct the pages ([#2712](https://github.com/aziontech/docs/issues/2712)) ([fcb2a30](https://github.com/aziontech/docs/commit/fcb2a300dc6fc24d79e004c8967b0e89460ff46b))
* **real-time-events:** verify the Overview, Quickstart, How it works, and Limits against the product ([#2715](https://github.com/aziontech/docs/issues/2715)) ([a19a861](https://github.com/aziontech/docs/commit/a19a8613f42979a06433c6dfbad7d359ab3d37ed))


### Documentation

* **azion-lib:** add npm, Yarn, and pnpm install commands to the usage pages ([#2699](https://github.com/aziontech/docs/issues/2699)) ([cd8fe5e](https://github.com/aziontech/docs/commit/cd8fe5e94c0926399d25b2e3390fcbbba07e3d01))

## [2.8.0](https://github.com/aziontech/docs/compare/docs-v2.7.0...docs-v2.8.0) (2026-11-26)


### Features

* **guides:** add a guide to serve Google tags from your own domain ([#2694](https://github.com/aziontech/docs/issues/2694)) ([fe30408](https://github.com/aziontech/docs/commit/fe30408b45567fae93e0aa870a41f8dd4d923f74))
* **sql-database:** add a write example with useExecute to the SQL Database API page ([#2702](https://github.com/aziontech/docs/issues/2702)) ([928a24b](https://github.com/aziontech/docs/commit/928a24b1288fc478bde02fa46b2545ea6d11d671))
* **versions:** add a platform version select and declare page versions ([#2695](https://github.com/aziontech/docs/issues/2695)) ([d03d1bb](https://github.com/aziontech/docs/commit/d03d1bb98568549536e79afb0deba1d046633c51))


### Bug Fixes

* **agent-setup:** verify every agent page against the product and rename Windsurf to Devin Desktop ([#2703](https://github.com/aziontech/docs/issues/2703)) ([666aa1c](https://github.com/aziontech/docs/commit/666aa1c479a34c583d4e61dc437d2fb95243b379))
* **ai-inference:** move LoRA Fine-Tune into Reference and classify it as a Feature ([#2692](https://github.com/aziontech/docs/issues/2692)) ([fd25634](https://github.com/aziontech/docs/commit/fd25634a523307ac5e2ef71f8a6a207402565b5a))
* **connectors:** verify every page against the product and rebuild the Overviews ([#2696](https://github.com/aziontech/docs/issues/2696)) ([578d198](https://github.com/aziontech/docs/commit/578d198d25b106bb31059e879f51b4bb774fd021))
* **firewall:** verify every page against the product and rebuild the Overviews ([#2706](https://github.com/aziontech/docs/issues/2706)) ([10cc498](https://github.com/aziontech/docs/commit/10cc498192f30e7c77715515feb78c7d7bf215e5))
* **mcp:** state the errors the MCP servers return for a Bearer header ([#2704](https://github.com/aziontech/docs/issues/2704)) ([a9244f9](https://github.com/aziontech/docs/commit/a9244f9ed93e3c383d5e4289b0cc9217380098f1))
* **overviews:** make the reference CTA an outlined button ([#2708](https://github.com/aziontech/docs/issues/2708)) ([77c4dc0](https://github.com/aziontech/docs/commit/77c4dc04b7bae91ac5ad9c103cab2fa23cab406b))
* **real-time-metrics:** verify the Overview, Quickstart, How it works, and Limits against the product ([#2705](https://github.com/aziontech/docs/issues/2705)) ([11573af](https://github.com/aziontech/docs/commit/11573afa56ead9bf6b9dcf78fd0a51d58893f234))
* **sidebar:** head the page's tree with the menu's own Back button ([#2700](https://github.com/aziontech/docs/issues/2700)) ([e06d727](https://github.com/aziontech/docs/commit/e06d727afea103e8f00e33cd058f0bedb49fb6b8))


### Documentation

* **cli:** document the deploy of a pre-built folder and the skip flags ([#2707](https://github.com/aziontech/docs/issues/2707)) ([150464e](https://github.com/aziontech/docs/commit/150464e6492be293c217eaacd2fef54939045e3f))
* **runtime:** document the fetch timeouts and how to stop a slow streamed body ([#2698](https://github.com/aziontech/docs/issues/2698)) ([134e593](https://github.com/aziontech/docs/commit/134e5930dde7a94f94d350d1292b606867be2f8b))

## [2.7.0](https://github.com/aziontech/docs/compare/docs-v2.6.0...docs-v2.7.0) (2026-11-23)


### Features

* **guides:** add how-tos for the Azion API v4, Terraform, and Azion Lib ([#2665](https://github.com/aziontech/docs/issues/2665)) ([4ee042b](https://github.com/aziontech/docs/commit/4ee042be58763cf9b497c97ba6231ab6ec480139))


### Bug Fixes

* **ai-inference:** correct the copilot and upload-inspection designs and the dimensions row ([#2675](https://github.com/aziontech/docs/issues/2675)) ([055ceb6](https://github.com/aziontech/docs/commit/055ceb688ab76df8cd6206b06ecdd7e2676852b3))
* **cli:** document the --cascade and --secret defaults from the CLI source ([#2663](https://github.com/aziontech/docs/issues/2663)) ([4ab0b16](https://github.com/aziontech/docs/commit/4ab0b16f222a48d80bc07a9a84cd37f0d0b4a725))
* **cli:** remove flags and commands the CLI does not support from the reference ([#2678](https://github.com/aziontech/docs/issues/2678)) ([3eb881c](https://github.com/aziontech/docs/commit/3eb881cc2556eceee9c5d99f63ede91c478517e4))
* **docs:** add verified product behavior to 23 pages across six sections ([#2679](https://github.com/aziontech/docs/issues/2679)) ([e96e46e](https://github.com/aziontech/docs/commit/e96e46ede792259528559908f24a474fba451cae))
* **edge-pulse:** list the data the tag sends and register pulseEvents as API-only ([#2672](https://github.com/aziontech/docs/issues/2672)) ([cb8a77b](https://github.com/aziontech/docs/commit/cb8a77bdfc574b471b9dfaf57bdb94609510da75))
* **firewall:** correct the 24003 fix, the domains bound, and Bot Manager Lite for APIs ([#2664](https://github.com/aziontech/docs/issues/2664)) ([9af5d62](https://github.com/aziontech/docs/commit/9af5d62f89e2c7060a3d2af89361c3c1adfe1f3c))
* **functions:** condition firewall ctx.args on the build and finish the review follow-ups ([#2690](https://github.com/aziontech/docs/issues/2690)) ([2239d45](https://github.com/aziontech/docs/commit/2239d45b8d3412c31a2292ff67f4138a9d98ef6e))
* **functions:** correct the handler contract for env, ctx, Args, and the firewall handler ([#2688](https://github.com/aziontech/docs/issues/2688)) ([bdfdb25](https://github.com/aziontech/docs/commit/bdfdb25329f5b637e7b54d799d7a04d58c29a562))
* **marketplace:** run the Leakstream response function on the firewall event ([#2670](https://github.com/aziontech/docs/issues/2670)) ([d52f938](https://github.com/aziontech/docs/commit/d52f938f0c13f41247253145666898640078e31a))
* **object-storage:** state the billing class of ListObjects on S3 compatibility ([#2687](https://github.com/aziontech/docs/issues/2687)) ([8159068](https://github.com/aziontech/docs/commit/81590689980763b80bb5af625f9cb1802fd65103))
* **observe:** correct the payload, WAF ranking, and activation facts on four pages ([#2676](https://github.com/aziontech/docs/issues/2676)) ([1b2ded6](https://github.com/aziontech/docs/commit/1b2ded662aaf3d668f95ef33f56ef819395d06ae))
* **pricing:** move Connectors pricing to Build and fix Managed Configurations ([#2667](https://github.com/aziontech/docs/issues/2667)) ([f848cd7](https://github.com/aziontech/docs/commit/f848cd72ca6c56c2ba642a3040581853625a5814))
* **redirects:** match docs redirects when the URL has a query string ([#2681](https://github.com/aziontech/docs/issues/2681)) ([89032d8](https://github.com/aziontech/docs/commit/89032d87f2acdc17e40f86083c6390640b2a0adc))
* **sql:** describe the SQL library failure as one top-level error ([#2662](https://github.com/aziontech/docs/issues/2662)) ([743c83b](https://github.com/aziontech/docs/commit/743c83be1ae71d36b15cc6f3a990978de6c3efe6))
* **store:** correct the Azion.Storage citation and the bucket operations in the S3 classes ([#2674](https://github.com/aziontech/docs/issues/2674)) ([c2ea4d2](https://github.com/aziontech/docs/commit/c2ea4d227edd7114a7c7a1ce5fe2476821856c1b))
* **support:** move the troubleshooting query to workloadEvents and match the ticket form ([#2668](https://github.com/aziontech/docs/issues/2668)) ([dcc131d](https://github.com/aziontech/docs/commit/dcc131d316b1a937c999e7d4fc9d2d8e8902daf5))


### Documentation

* **functions:** move the fetch samples to the ES Modules handler ([#2686](https://github.com/aziontech/docs/issues/2686)) ([18ecaeb](https://github.com/aziontech/docs/commit/18ecaeb733009f6aca8dfc76e5b35b95ff2d4bdb))
* **sql:** retire the EdgeSQL Shell pages and every mention of the tool ([#2671](https://github.com/aziontech/docs/issues/2671)) ([7aedfb7](https://github.com/aziontech/docs/commit/7aedfb76dc338e39a2f1c2ab83942b16b17a2c0a))
* **style-guide:** describe the redirect check and the query string match ([#2682](https://github.com/aziontech/docs/issues/2682)) ([3e28dd2](https://github.com/aziontech/docs/commit/3e28dd205bad4da4127ee749c8baeb346d5a10aa))
* **use-cases:** add Prisma Postgres to external database designs ([#2680](https://github.com/aziontech/docs/issues/2680)) ([c713cb3](https://github.com/aziontech/docs/commit/c713cb3b770208743f17c6c57ede9c3aaa29c58b))

## [2.6.0](https://github.com/aziontech/docs/compare/docs-v2.5.0...docs-v2.6.0) (2026-11-18)


### Features

* **platform:** give Certificate Manager and Custom Pages their own sections and rework Workloads ([#2659](https://github.com/aziontech/docs/issues/2659)) ([e466394](https://github.com/aziontech/docs/commit/e466394bdc8b0f004f0bfee891b69b308070f409))


### Bug Fixes

* **architectures:** point Deploy buttons at the gallery template slugs ([#2614](https://github.com/aziontech/docs/issues/2614)) ([1b7b8cc](https://github.com/aziontech/docs/commit/1b7b8ccfab30378fffb00bf7d253bfff0671493b))
* **guides:** correct the Account Lockout samples and move the Entra SCIM calls to API v4 ([#2657](https://github.com/aziontech/docs/issues/2657)) ([fe8c834](https://github.com/aziontech/docs/commit/fe8c8344ee664e771ce3104497d0952c2bdb5651))
* **opennext:** migrate the OpenNext guide to the v4 azion.config.js format ([#2651](https://github.com/aziontech/docs/issues/2651)) ([8e99774](https://github.com/aziontech/docs/commit/8e99774071216475001ec77d8b4979a3d548d01c))
* **samples:** make code samples parse on six page pairs ([#2628](https://github.com/aziontech/docs/issues/2628)) ([1d091e7](https://github.com/aziontech/docs/commit/1d091e704a0857ed9be84d07e67db56556e2cdf6))


### Documentation

* **applications:** rework the Applications section to the current style guide ([#2660](https://github.com/aziontech/docs/issues/2660)) ([e714cd2](https://github.com/aziontech/docs/commit/e714cd285a057251b99076de8c55087bd24b803d))
* **firewall:** retire the WAF and Bot Manager examples hubs ([#2656](https://github.com/aziontech/docs/issues/2656)) ([5ef4155](https://github.com/aziontech/docs/commit/5ef4155e51ff1f091909546d125d6a0e30c7b096))
* **style-guide:** reshape the Overview and say each fact once ([#2658](https://github.com/aziontech/docs/issues/2658)) ([539f41b](https://github.com/aziontech/docs/commit/539f41b1b4c69041502397adf017cf4b0cce8347))
* **templates:** point the remaining Deploy links to the March 2026 catalog ([#2599](https://github.com/aziontech/docs/issues/2599)) ([0d8178e](https://github.com/aziontech/docs/commit/0d8178e94c5092df6bafa5aa045f434f0d558166))

## [2.5.0](https://github.com/aziontech/docs/compare/docs-v2.4.4...docs-v2.5.0) (2026-11-16)


### Features

* **guides:** add end-to-end tutorials for six products ([#2652](https://github.com/aziontech/docs/issues/2652)) ([f83c778](https://github.com/aziontech/docs/commit/f83c77861e1d60354b2730e24b435331c3b11c27))
* **nav:** give every breadcrumb crumb a page and make CLI commands runnable ([#2636](https://github.com/aziontech/docs/issues/2636)) ([155d22d](https://github.com/aziontech/docs/commit/155d22d90c32fb2c707c07e8a98b693c38326b51))


### Bug Fixes

* **accounts:** hyphenate Real-Time Purge and name the Bills tab in the permissions table ([#2581](https://github.com/aziontech/docs/issues/2581)) ([8d81564](https://github.com/aziontech/docs/commit/8d8156460bf846b9884fc9929d3f7b5e6add6133))
* **agreements:** fix the FAQ index links and move the 2016 SLA off the current page ([#2633](https://github.com/aziontech/docs/issues/2633)) ([3cbf585](https://github.com/aziontech/docs/commit/3cbf585e8735cef23b01b6186d3aab6a90137b38))
* **ai-inference:** review the AI Inference section and correct it from live tests ([#2641](https://github.com/aziontech/docs/issues/2641)) ([30a54ec](https://github.com/aziontech/docs/commit/30a54ec147d582582156d04b3907c8fdea9542ba))
* **cli:** drop azion update workload-deployment, which the CLI does not expose ([#2639](https://github.com/aziontech/docs/issues/2639)) ([f8d8333](https://github.com/aziontech/docs/commit/f8d83332f9410f20c15740e466a699786d059910))
* **compliance:** correct the SOC report cadence and PCI DSS version ([#2585](https://github.com/aziontech/docs/issues/2585)) ([6a4a60d](https://github.com/aziontech/docs/commit/6a4a60d6c3b683e5e1861c0c7f3463bdff801689))
* **firewall:** correct the CLI binding, the WAF config sample, and the JWT paywall steps ([#2565](https://github.com/aziontech/docs/issues/2565)) ([1cac328](https://github.com/aziontech/docs/commit/1cac3285850ff40941d62d8144781198789dd6be))
* **functions:** state that the Response Phase runs only Lua functions ([#2650](https://github.com/aziontech/docs/issues/2650)) ([bf4069c](https://github.com/aziontech/docs/commit/bf4069ceda54011bb6711ad61efd75fddbd592a4))
* **fundamentals:** rewrite the Load Balancer steps in minimize-downtime from the reference ([#2578](https://github.com/aziontech/docs/issues/2578)) ([95f9997](https://github.com/aziontech/docs/commit/95f9997be976d5cf9decb1ab0b0cfe1bd532a417))
* **guides:** match the QStash variable and the Functions usage response to the code ([#2571](https://github.com/aziontech/docs/issues/2571)) ([e343d1c](https://github.com/aziontech/docs/commit/e343d1cba96c4306a855ca70611f88dbcdf3365c))
* **links:** point pt-br links to their existing pt-br pages ([#2620](https://github.com/aziontech/docs/issues/2620)) ([57c8125](https://github.com/aziontech/docs/commit/57c8125badaee0fbdac0506d006bc63c72b1a1f0))
* **links:** point the v3 Applications reference and the guides at the current pages ([#2646](https://github.com/aziontech/docs/issues/2646)) ([81f80bf](https://github.com/aziontech/docs/commit/81f80bf7c2ac4047dce788a5e9f4edd5e36c2f0a))
* **marketplace:** drop the Azion CLI prerequisite from firewall integration guides ([#2612](https://github.com/aziontech/docs/issues/2612)) ([ae7bf16](https://github.com/aziontech/docs/commit/ae7bf16a41e22add1035e6b4cdceef9206b4841c))
* **observe:** name the query editor list instead of its position in the Grafana guides ([#2643](https://github.com/aziontech/docs/issues/2643)) ([b386f31](https://github.com/aziontech/docs/commit/b386f3124a6f89f3ff81bbdd9a5dc75303ccc0c7))
* **orchestrator:** fix broken bind and create-service API samples ([#2574](https://github.com/aziontech/docs/issues/2574)) ([9490e5f](https://github.com/aziontech/docs/commit/9490e5f01752cf32edf45038da7e1645f10ada16))
* **runtime:** clean up unused imports and JSDoc in the Node.js API samples ([#2649](https://github.com/aziontech/docs/issues/2649)) ([f541482](https://github.com/aziontech/docs/commit/f5414820cececfc99a7272ddad797a7cecba5a27))
* **structure:** tag bare code fences, fix heading skips, add pt-br meta_tags ([#2629](https://github.com/aziontech/docs/issues/2629)) ([be433a0](https://github.com/aziontech/docs/commit/be433a00ccb141e7ac85f03eb6ba58545316e729))
* **terminology:** replace desempenho and aplicativo in pt-br pages ([#2621](https://github.com/aziontech/docs/issues/2621)) ([9859029](https://github.com/aziontech/docs/commit/9859029e4701dc077dc3f41536fbf9902fde6eb6))


### Documentation

* **applications:** Run Function needs only Functions; fix WEBP and CORS prerequisites ([#2580](https://github.com/aziontech/docs/issues/2580)) ([41dbced](https://github.com/aziontech/docs/commit/41dbced3ace3880763d02fb9bde2b5c6b2cd879e))
* **architectures:** keep security-modernization and bot-management as API v3 versions ([#2589](https://github.com/aziontech/docs/issues/2589)) ([fc25bf7](https://github.com/aziontech/docs/commit/fc25bf7ba2448e0f19ccd14fd89653d2d5f5cf7e))
* **cli:** document azion workload-deployment and fix pages that say the CLI cannot bind a deployment ([#2567](https://github.com/aziontech/docs/issues/2567)) ([b596a5c](https://github.com/aziontech/docs/commit/b596a5c2d581a143a400448c0199000debd0f732))
* **console:** apply the review of the Console path convention ([#2644](https://github.com/aziontech/docs/issues/2644)) ([e84b283](https://github.com/aziontech/docs/commit/e84b283608aecc805a308b5d405b62f0ab270c6e))
* **fundamentals:** apply the reader review and the style guide to the Fundamentals pages ([#2558](https://github.com/aziontech/docs/issues/2558)) ([c9b16ab](https://github.com/aziontech/docs/commit/c9b16ab55089b6c5d388d05784ca842b9c8d8d28))
* **guides:** make the auth layer and vector search tutorials runnable ([#2566](https://github.com/aziontech/docs/issues/2566)) ([43199bf](https://github.com/aziontech/docs/commit/43199bf5cadc19297534434c0a59d36eebf44b60))
* **guides:** replace the residual "These checks confirm" lines with use-case expect blocks ([#2611](https://github.com/aziontech/docs/issues/2611)) ([ee0f695](https://github.com/aziontech/docs/commit/ee0f695448c3b43a9cd3497c2f673252573284b8))
* **migration:** share the repeated migration-guide procedures as partials ([#2619](https://github.com/aziontech/docs/issues/2619)) ([f1d2162](https://github.com/aziontech/docs/commit/f1d21621bbb9c470a205a32fd25e525a5ded9e5f))
* **nav:** triage the pages outside the navigation ([#2593](https://github.com/aziontech/docs/issues/2593)) ([cf7f0d2](https://github.com/aziontech/docs/commit/cf7f0d2b7310b9e51322088c57e4ccc62f0969cd))
* **observe:** fix dataset name, Data Stream filter, and Grafana Data path ([#2573](https://github.com/aziontech/docs/issues/2573)) ([e302ed0](https://github.com/aziontech/docs/commit/e302ed01fd906b6b84c2f2d11d2b3c95dead1edb))
* **observe:** use the current GraphQL dataset names across Observe and guides ([#2579](https://github.com/aziontech/docs/issues/2579)) ([92d9535](https://github.com/aziontech/docs/commit/92d95353f5be18e23e806cec28de6a8a3c7b3aa1))
* **orchestrator:** consolidate duplicate guides and write How it works ([#2588](https://github.com/aziontech/docs/issues/2588)) ([bf03fc7](https://github.com/aziontech/docs/commit/bf03fc7d7d89d1fd7b4e5a163d45b7f3499a7a3a))
* **orchestrator:** split how-tos into API v4 and API v3 pages ([#2584](https://github.com/aziontech/docs/issues/2584)) ([d480006](https://github.com/aziontech/docs/commit/d480006020a22912b34e0cc88f0650dce7625d65))
* **platform:** retire the v3 build and deploy journey pages ([#2587](https://github.com/aziontech/docs/issues/2587)) ([a1c2299](https://github.com/aziontech/docs/commit/a1c22997ddfc2ccf64bb792ceee1325c0e557842))
* **readability:** split the long sentences in the Runtime, CLI, Reference, and KV Store pages ([#2635](https://github.com/aziontech/docs/issues/2635)) ([90443af](https://github.com/aziontech/docs/commit/90443af8f3b1c5e92cffbab97999be6981cb7535))
* **release-notes:** fix the October 14 anchor and merge the duplicate February 24 entry ([#2572](https://github.com/aziontech/docs/issues/2572)) ([ae576e5](https://github.com/aziontech/docs/commit/ae576e58b061beb2798e5a8c7c7f6ae810a7b0b1))
* **runtime:** fix the azion dev port and the function size limit ([#2583](https://github.com/aziontech/docs/issues/2583)) ([48db006](https://github.com/aziontech/docs/commit/48db00651d31f646ebc8bccdf3b5e47ebe8a2a53))
* **runtime:** migrate Node.js API samples to the ES Modules handler (MM-16245) ([#2592](https://github.com/aziontech/docs/issues/2592)) ([f6f95a4](https://github.com/aziontech/docs/commit/f6f95a43f0e2aa43a3dcab85c528d820c6bf9e59))
* **secure:** retire the pre-Workloads security journey and guide pages ([#2586](https://github.com/aziontech/docs/issues/2586)) ([6ddf7ba](https://github.com/aziontech/docs/commit/6ddf7bab87f3510d56d4fb1a893897f0be366fe1))
* **store:** name the SQL and Storage libraries by their scoped packages ([#2575](https://github.com/aziontech/docs/issues/2575)) ([af6a369](https://github.com/aziontech/docs/commit/af6a3697c841b96b33cade50a58867eb2418d19e))
* **style-guide:** adopt the jsonl tag for JSON Lines samples ([#2642](https://github.com/aziontech/docs/issues/2642)) ([fea46fb](https://github.com/aziontech/docs/commit/fea46fb51b6de53a115e01172bd377d67946fcf3))
* **style-guide:** drop the nonexistent GlossaryFilter from the glossary template ([#2577](https://github.com/aziontech/docs/issues/2577)) ([e65be43](https://github.com/aziontech/docs/commit/e65be431a3e23c9c08774610f5a4c359a2ca78e4))
* **style-guide:** settle closing names, sentence caps, and the date rule ([#2630](https://github.com/aziontech/docs/issues/2630)) ([451f5f7](https://github.com/aziontech/docs/commit/451f5f78affcde4cbc72529bf02e001ffe2b63fb))
* **style-guide:** standardize Azion Console click paths ([#2596](https://github.com/aziontech/docs/issues/2596)) ([5a7ecbc](https://github.com/aziontech/docs/commit/5a7ecbc2c10801da31532246e3799e79b943dd3b))
* **templates:** apply the review of the migrated template guides ([#2645](https://github.com/aziontech/docs/issues/2645)) ([fd09000](https://github.com/aziontech/docs/commit/fd09000a3162f69832fd3198d508ac995c93d81d))
* **templates:** list the Astro templates that only the showcase covered ([#2595](https://github.com/aziontech/docs/issues/2595)) ([c64fc19](https://github.com/aziontech/docs/commit/c64fc19c556fed414e9c90ff92ed0413d7e20d16))
* **templates:** migrate the legacy template guides to the current guide pattern ([#2597](https://github.com/aziontech/docs/issues/2597)) ([6b4bb55](https://github.com/aziontech/docs/commit/6b4bb5550f49a38882e629bd9adc86f9507bc4bf))
* **templates:** point Deploy links to the current Marketplace catalog (MM-16236) ([#2582](https://github.com/aziontech/docs/issues/2582)) ([269601c](https://github.com/aziontech/docs/commit/269601cc4b45096c40a1debe6abd4cf31d374f94))
* **terminology:** retire Edge Node, module, and add-on from current pages ([#2618](https://github.com/aziontech/docs/issues/2618)) ([5fcd8da](https://github.com/aziontech/docs/commit/5fcd8daca3b95a2737c9e815ad78951635c9ae98))
* **terraform:** rewrite the samples for provider v2.10.0 ([#2557](https://github.com/aziontech/docs/issues/2557)) ([c1871a9](https://github.com/aziontech/docs/commit/c1871a90a6ef6eecb03c253a3c452941a4600b9d))
* **workloads:** review the Workloads section with the style guide and correct it from live tests ([#2570](https://github.com/aziontech/docs/issues/2570)) ([d132e62](https://github.com/aziontech/docs/commit/d132e622006273cbe97c051776b9cfd1c7d28e40))

## [2.4.4](https://github.com/aziontech/docs/compare/docs-v2.4.3...docs-v2.4.4) (2026-11-10)


### Bug Fixes

* **applications:** apply live test results and define each resource by its role ([#2626](https://github.com/aziontech/docs/issues/2626)) ([1f841e4](https://github.com/aziontech/docs/commit/1f841e408508ef9bf9f5be03f32d17416477199e))

## [2.4.3](https://github.com/aziontech/docs/compare/docs-v2.4.2...docs-v2.4.3) (2026-11-09)


### Documentation

* **applications:** review the Applications section and apply the updated writing rules ([#2615](https://github.com/aziontech/docs/issues/2615)) ([c1df92f](https://github.com/aziontech/docs/commit/c1df92f2885e5a4a17ded9eb44186a12203ebf35))

## [2.4.2](https://github.com/aziontech/docs/compare/docs-v2.4.1...docs-v2.4.2) (2026-11-09)


### Documentation

* **style-guide:** align the guide with the shipped sections and settle its open rules ([#2600](https://github.com/aziontech/docs/issues/2600)) ([5ea57c0](https://github.com/aziontech/docs/commit/5ea57c0202d2d0023f288462a5c87fd1b453c5d4))

## [2.4.1](https://github.com/aziontech/docs/compare/docs-v2.4.0...docs-v2.4.1) (2026-11-04)


### Documentation

* **applications:** fix rewrite argument, certificate API, workload domains, and connector CLI ([#2562](https://github.com/aziontech/docs/issues/2562)) ([4c1f835](https://github.com/aziontech/docs/commit/4c1f835e8c1488f12a02946006597f373b955368))
* **firewall:** add the Execution Environment step to the firewall function guides ([#2543](https://github.com/aziontech/docs/issues/2543)) ([a1d5d4e](https://github.com/aziontech/docs/commit/a1d5d4ec5c1e7618276825f27e227cdecc8058bb))
* **functions:** end every firewall handler path with one finishing action ([#2542](https://github.com/aziontech/docs/issues/2542)) ([ac062f6](https://github.com/aziontech/docs/commit/ac062f670961b05af423a3876fef0bda75d57dea))
* **marketplace:** fix invalid Arguments JSON in 7 integration guides ([#2559](https://github.com/aziontech/docs/issues/2559)) ([dd8b4f5](https://github.com/aziontech/docs/commit/dd8b4f5fd98fddd7d632d3b774413d02f1d92d77))
* **runtime:** fix broken example code in the Runtime reference ([#2556](https://github.com/aziontech/docs/issues/2556)) ([d19f105](https://github.com/aziontech/docs/commit/d19f1053c13cff2fd62bbd28c015fa57e641530f))
* **style-guide:** review the EN style guide against the naming catalog (MM-16284) ([#2561](https://github.com/aziontech/docs/issues/2561)) ([7660311](https://github.com/aziontech/docs/commit/7660311425581a257c1186cd0b7cd73f570ab7f9))
* **templates:** reconcile Console Deploy links with the current catalog ([#2563](https://github.com/aziontech/docs/issues/2563)) ([25df790](https://github.com/aziontech/docs/commit/25df790aaf4b31b216ec5d64be2ca7d83b27e844))
* **workloads:** document custom page assignment with azion workload-deployment ([#2564](https://github.com/aziontech/docs/issues/2564)) ([b75477a](https://github.com/aziontech/docs/commit/b75477ac5c0b726ae9f084cd5f9aeba96eb89620))

## [2.4.0](https://github.com/aziontech/docs/compare/docs-v2.3.4...docs-v2.4.0) (2026-11-03)


### Features

* **platform:** add Overview pages for the nested Products ([#2536](https://github.com/aziontech/docs/issues/2536)) ([3d7b2d0](https://github.com/aziontech/docs/commit/3d7b2d0ac3344acd68b226e6470578bdcf507782))


### Documentation

* **plans:** stop tying features and quotas to support tiers and legacy plans ([#2541](https://github.com/aziontech/docs/issues/2541)) ([9acd12c](https://github.com/aziontech/docs/commit/9acd12c1ae5e66d064e735894af3694b1d1cc1bc))
* **release-notes:** add release notes for Sep 3 and Sep 19, 2026 ([#2385](https://github.com/aziontech/docs/issues/2385)) ([39103de](https://github.com/aziontech/docs/commit/39103de6545c3197a4b03f6e14a025d1c25fe6e2))

## [2.3.4](https://github.com/aziontech/docs/compare/docs-v2.3.3...docs-v2.3.4) (2026-10-29)


### Documentation

* **services:** describe Security Response Team from the Terms of Service scope ([#2463](https://github.com/aziontech/docs/issues/2463)) ([e5f916a](https://github.com/aziontech/docs/commit/e5f916a49eaf763d872fcdab619eb7af54a7136b))

## [2.3.3](https://github.com/aziontech/docs/compare/docs-v2.3.2...docs-v2.3.3) (2026-10-29)


### Bug Fixes

* **platform:** correct the glossary facts and the scripted deploy path ([#2515](https://github.com/aziontech/docs/issues/2515)) ([deceb97](https://github.com/aziontech/docs/commit/deceb977cd7a67da0772a96976019910b449a95d))

## [2.3.2](https://github.com/aziontech/docs/compare/docs-v2.3.1...docs-v2.3.2) (2026-10-24)


### Documentation

* **diagrams:** redraw every other diagram in the use-case diagram style ([#2513](https://github.com/aziontech/docs/issues/2513)) ([799d807](https://github.com/aziontech/docs/commit/799d80745b396b3b0af0fce1a7c945f85c090efc))
* **examples:** regionalism cleanup ([#2512](https://github.com/aziontech/docs/issues/2512)) ([d4f67f3](https://github.com/aziontech/docs/commit/d4f67f32cb213ce9778f8b23e860ee096faad88a))
* **use-cases:** redraw the use-case diagrams with the way back and check their claims ([#2509](https://github.com/aziontech/docs/issues/2509)) ([907138c](https://github.com/aziontech/docs/commit/907138c1f5cb1379c32527a7e89354de66d963c8))
* **version:** take the v3 pages out of the side menu and standardize the version notices ([#2511](https://github.com/aziontech/docs/issues/2511)) ([c2ca59d](https://github.com/aziontech/docs/commit/c2ca59d77dd92b5387995337833f8625102048e0))

## [2.3.1](https://github.com/aziontech/docs/compare/docs-v2.3.0...docs-v2.3.1) (2026-10-22)


### Documentation

* **devtools:** document Azion CLI 4.24.0, Bundler 1.2.0, and config 1.1.0 ([#2505](https://github.com/aziontech/docs/issues/2505)) ([f3003af](https://github.com/aziontech/docs/commit/f3003afc019f36495d26593492d0c91100117d6d))
* **terraform:** document Terraform Provider 2.10.0 and fix the Edge DNS schema ([#2507](https://github.com/aziontech/docs/issues/2507)) ([a36bc2c](https://github.com/aziontech/docs/commit/a36bc2cb904d211eeda5ce31e882ed1e435d3bb4))

## [2.3.0](https://github.com/aziontech/docs/compare/docs-v2.2.1...docs-v2.3.0) (2026-10-21)


### Features

* **redirects:** publish the docs Massive Redirect args on production deploy ([#2500](https://github.com/aziontech/docs/issues/2500)) ([99114ba](https://github.com/aziontech/docs/commit/99114baf5c874c9786e388056d44a308020748db))


### Documentation

* **accounts:** document the MFA reset from MFA Management ([#2502](https://github.com/aziontech/docs/issues/2502)) ([b809d01](https://github.com/aziontech/docs/commit/b809d013aa7d57d55c99902cfe89e7dad6e17b9e))

## [2.2.1](https://github.com/aziontech/docs/compare/docs-v2.2.0...docs-v2.2.1) (2026-10-21)


### Documentation

* **use-cases:** name the Reference Architecture pages after the use-case catalog ([#2497](https://github.com/aziontech/docs/issues/2497)) ([fabebad](https://github.com/aziontech/docs/commit/fabebad72ae41ecf8071a95d4e749b065e27ac65))

## [2.2.0](https://github.com/aziontech/docs/compare/docs-v2.1.4...docs-v2.2.0) (2026-10-15)


### Features

* tell agents when to use Azion, and give doc pages structured data ([#2493](https://github.com/aziontech/docs/issues/2493)) ([2d87045](https://github.com/aziontech/docs/commit/2d87045be3bfb292b5623a2b0392263b9bdd0879))

## [2.1.4](https://github.com/aziontech/docs/compare/docs-v2.1.3...docs-v2.1.4) (2026-10-15)


### Documentation

* stop documenting workload deployment, and break up the Azion Lib Applications page ([#2490](https://github.com/aziontech/docs/issues/2490)) ([f1f6dcc](https://github.com/aziontech/docs/commit/f1f6dccdda6372764fc1002c7975f64f75cd1da5))

## [2.1.3](https://github.com/aziontech/docs/compare/docs-v2.1.2...docs-v2.1.3) (2026-10-15)


### Bug Fixes

* **seo:** stop minting parameter URLs, break a redirect loop, and repair the edit links ([#2487](https://github.com/aziontech/docs/issues/2487)) ([5a71d66](https://github.com/aziontech/docs/commit/5a71d66c1ad8903c4745940c48a8f8fd08818d14))

## [2.1.2](https://github.com/aziontech/docs/compare/docs-v2.1.1...docs-v2.1.2) (2026-10-15)


### Bug Fixes

* **docs:** give the v3 reader a path through the guides that lost one ([#2483](https://github.com/aziontech/docs/issues/2483)) ([81f1fe9](https://github.com/aziontech/docs/commit/81f1fe902c0f4db34ee9d711a90133921bc31731))
* **docs:** name the WAF exception reference page for the settings it holds ([#2485](https://github.com/aziontech/docs/issues/2485)) ([170a295](https://github.com/aziontech/docs/commit/170a2957d3786222bab45f0c6263bc927054249a))

## [2.1.1](https://github.com/aziontech/docs/compare/docs-v2.1.0...docs-v2.1.1) (2026-10-14)


### Bug Fixes

* **docs:** general semrush issues ([#2480](https://github.com/aziontech/docs/issues/2480)) ([089aa13](https://github.com/aziontech/docs/commit/089aa13c8b03f85d6ef53f21978678d7ddbfb6a8))

## [2.1.0](https://github.com/aziontech/docs/compare/docs-v2.0.7...docs-v2.1.0) (2026-10-14)


### Features

* **changelog:** announce the Azion MCP Servers GA ([#2461](https://github.com/aziontech/docs/issues/2461)) ([37379da](https://github.com/aziontech/docs/commit/37379daa432d8df4151fda8362dae0c43e08d31d))


### Bug Fixes

* **docs:** general support fixes ([#2478](https://github.com/aziontech/docs/issues/2478)) ([c4aeb57](https://github.com/aziontech/docs/commit/c4aeb5767bb0e93b5f712deb9e100cdaf63a87f3))

## [2.0.7](https://github.com/aziontech/docs/compare/docs-v2.0.6...docs-v2.0.7) (2026-10-14)


### Bug Fixes

* **docs:** restore the cross-firewall Set WAF warning ([#2474](https://github.com/aziontech/docs/issues/2474)) ([1db1047](https://github.com/aziontech/docs/commit/1db1047ffc79293f05e95bb3c6022b6803de3efa))

## [2.0.6](https://github.com/aziontech/docs/compare/docs-v2.0.5...docs-v2.0.6) (2026-10-14)


### Bug Fixes

* **tabs:** hold the clicked section still and give every interface strip one order ([#2471](https://github.com/aziontech/docs/issues/2471)) ([e88da04](https://github.com/aziontech/docs/commit/e88da04a29abcc91d40d3ae3be35e7785f1e4d41))

## [2.0.5](https://github.com/aziontech/docs/compare/docs-v2.0.4...docs-v2.0.5) (2026-10-14)


### Bug Fixes

* **docs:** general technical fixes ([#2469](https://github.com/aziontech/docs/issues/2469)) ([49068c0](https://github.com/aziontech/docs/commit/49068c079e60293e46d38ab92d9a0f3200dc9ca1))


### Documentation

* **tabs:** name the interface in every panel and give each page one strip ([#2467](https://github.com/aziontech/docs/issues/2467)) ([2a54903](https://github.com/aziontech/docs/commit/2a5490339370f0e5c9ebe63cc0781743bc28244e))

## [2.0.4](https://github.com/aziontech/docs/compare/docs-v2.0.3...docs-v2.0.4) (2026-10-13)


### Bug Fixes

* **docs:** drop the accepted-value rows from the WAF limits table ([#2464](https://github.com/aziontech/docs/issues/2464)) ([bf3819e](https://github.com/aziontech/docs/commit/bf3819e2f926aa4da41ddeb3e969f01c9143d6b0))

## [2.0.3](https://github.com/aziontech/docs/compare/docs-v2.0.2...docs-v2.0.3) (2026-10-09)


### Documentation

* **use-cases:** explain each use case as a design and move values and checks into the guides ([#2457](https://github.com/aziontech/docs/issues/2457)) ([4f05338](https://github.com/aziontech/docs/commit/4f053388c890966b5c11778cf20f9de462cb2181))

## [2.0.2](https://github.com/aziontech/docs/compare/docs-v2.0.1...docs-v2.0.2) (2026-10-09)


### Bug Fixes

* **nav:** serve the navigation JSON from under the docs scope ([#2451](https://github.com/aziontech/docs/issues/2451)) ([7544f59](https://github.com/aziontech/docs/commit/7544f592078b8e72b3ccdd132efa8c74fbb7faa2))


### Continuous Integration

* **release:** purge the www.azion.com docs cache after the production deploy ([#2454](https://github.com/aziontech/docs/issues/2454)) ([211d736](https://github.com/aziontech/docs/commit/211d7361a90b6042b233f25019cab4e085c11ccc))
* **release:** reindex Algolia at the end of the production deploy ([#2444](https://github.com/aziontech/docs/issues/2444)) ([8a0ac1d](https://github.com/aziontech/docs/commit/8a0ac1db7cc8b3ccbbb2198ce71721eba6170db5))

## [2.0.1](https://github.com/aziontech/docs/compare/docs-v2.0.0...docs-v2.0.1) (2026-10-08)


### Bug Fixes

* **nav:** point the logo and Reference links at the docs home ([#2445](https://github.com/aziontech/docs/issues/2445)) ([126cb85](https://github.com/aziontech/docs/commit/126cb855435afe953a3f4525abe3c121f3b2f320))
* **nav:** reshape the mobile menu around the docs tree ([#2448](https://github.com/aziontech/docs/issues/2448)) ([d026459](https://github.com/aziontech/docs/commit/d0264594f13164a6a91a13a710699b6baafb0cfa))

## [2.0.0](https://github.com/aziontech/docs/compare/docs-v1.0.0...docs-v2.0.0) (2026-10-08)


### Features

* **agent-setup:** point the setup prompts at generated prompt.md instructions ([#2433](https://github.com/aziontech/docs/issues/2433)) ([7ef0f9f](https://github.com/aziontech/docs/commit/7ef0f9f14b203cd36f331d2b3a894a045a5f6651))
* **markdown-twin:** open guide twins with a skill-style header ([#2431](https://github.com/aziontech/docs/issues/2431)) ([d34e5d1](https://github.com/aziontech/docs/commit/d34e5d174a02d93a1b374e3c86249f03ce061e1d))


### Bug Fixes

* **agent-setup:** install the Azion CLI with the official script ([#2438](https://github.com/aziontech/docs/issues/2438)) ([dcbe270](https://github.com/aziontech/docs/commit/dcbe270e16a855bbd9a3ee6de36f4e305d9f30ce))
* **links:** repair broken in-body links and anchors ([#2440](https://github.com/aziontech/docs/issues/2440)) ([430ce8f](https://github.com/aziontech/docs/commit/430ce8f90b6d84e236a545ba3b0d310fe767db59))
* **llms:** serve pt-br llms.txt as UTF-8 and translate its descriptions ([#2427](https://github.com/aziontech/docs/issues/2427)) ([dc3a8d2](https://github.com/aziontech/docs/commit/dc3a8d25562c0fff606462eece0b1cb0e1fdbfda))


### Documentation

* **agreements:** remove Console Kit reference from the Terms of Service ([#2441](https://github.com/aziontech/docs/issues/2441)) ([0a030ed](https://github.com/aziontech/docs/commit/0a030edfc7ff4839f07bd781ef8e631cb9c11dd2))
* drop quickstart stage numbers and render docs components as webkit designs them ([#2430](https://github.com/aziontech/docs/issues/2430)) ([4913955](https://github.com/aziontech/docs/commit/4913955b8e47192d8312fa65147a47f8091a11b0))
* **guides:** rewrite the 23 guides  ([#2437](https://github.com/aziontech/docs/issues/2437)) ([45eb95a](https://github.com/aziontech/docs/commit/45eb95ac6dcfcfb2073af75d360b674995fd1238))
* **hubs:** turn the Professional Services and Agreements overviews into card hubs ([#2436](https://github.com/aziontech/docs/issues/2436)) ([7df85ce](https://github.com/aziontech/docs/commit/7df85ce54ca6c3194c3aab884b48053028aa69c9))
* **marketplace:** rework the Marketplace section against the current Console ([#2434](https://github.com/aziontech/docs/issues/2434)) ([99669dd](https://github.com/aziontech/docs/commit/99669dd4234a6aa6266ca1e0f86b56d3c2ea42f7))
* **migration:** rewrite the provider migration guides against the platform ([#2435](https://github.com/aziontech/docs/issues/2435)) ([486e731](https://github.com/aziontech/docs/commit/486e731d00de8fbd005b7290759eb17c71d8e9f1))
* state behavior instead of narrating test runs, and neutralize test-account values ([#2439](https://github.com/aziontech/docs/issues/2439)) ([051525c](https://github.com/aziontech/docs/commit/051525cdf750e8de9d72b8e38c60903586ab135f))


### Code Refactoring

* **docs:** rebuild the docs on Astro 7, Tailwind 4 and @aziontech/webkit 4 ([#2328](https://github.com/aziontech/docs/issues/2328)) ([bd16afb](https://github.com/aziontech/docs/commit/bd16afb07e790174d719d2e2a162526f402046bd))


### Continuous Integration

* **release:** deploy the docs to Azion stage and production with the CLI ([#2432](https://github.com/aziontech/docs/issues/2432)) ([474edf9](https://github.com/aziontech/docs/commit/474edf998aaf2ba5c04b7635e0aaec17aeb0ff06))
