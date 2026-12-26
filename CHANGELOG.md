# [1.9.0](https://github.com/Tensai75/NZBDonkey/compare/v1.8.0...v1.9.0) (2026-12-26)


### Features

* add authenticated NZBKing search support ([b52eaf6](https://github.com/Tensai75/NZBDonkey/commit/b52eaf6f7b87097b76fddf2441c33deab7ddaa79)), closes [#153](https://github.com/Tensai75/NZBDonkey/issues/153)

# [1.8.0](https://github.com/Tensai75/NZBDonkey/compare/v1.7.0...v1.8.0) (2026-10-21)


### Features

* additional interception method to directly capture clicks on links ([11da19b](https://github.com/Tensai75/NZBDonkey/commit/11da19bd2373d15c08a2828b8a65efa796ced202)), closes [#142](https://github.com/Tensai75/NZBDonkey/issues/142)

# [1.7.0](https://github.com/Tensai75/NZBDonkey/compare/v1.6.0...v1.7.0) (2026-04-19)


### Bug Fixes

* allow interception from service worker and subdocuments ([2863e90](https://github.com/Tensai75/NZBDonkey/commit/2863e904c9c76084053a5ffe5aa3e4df8ad66e22))
* ignore prefetch requests on Chrome ([9af9f4b](https://github.com/Tensai75/NZBDonkey/commit/9af9f4bfc32176ba7c22350c57f5f48fd22bf5fc)), closes [#131](https://github.com/Tensai75/NZBDonkey/issues/131)
* only run watchSettings callback if values have changed ([3487bf4](https://github.com/Tensai75/NZBDonkey/commit/3487bf4efb86bab2060b1b26350243f7ab866e34))
* refactor serializeRequest/deserializeRequest ([b3fb4fc](https://github.com/Tensai75/NZBDonkey/commit/b3fb4fc8d4aff8201523e899111b31215f61b1c7))
* refactor serializeResponse/deserializeResponse ([c4cc9f2](https://github.com/Tensai75/NZBDonkey/commit/c4cc9f2aaaec338fb60a687d9c187e1d8c78da6f))
* resolve settings watcher race condition ([6553160](https://github.com/Tensai75/NZBDonkey/commit/6553160d9a5581fdd1902eed19c882b8b073cb34))


### Features

* additional interception method to directly intercept fetch calls ([989a87a](https://github.com/Tensai75/NZBDonkey/commit/989a87ab4c893081e955534ec15ce048d1b711d0))

# [1.6.0](https://github.com/Tensai75/NZBDonkey/compare/v1.5.2...v1.6.0) (2026-03-28)


### Bug Fixes

* only send required information to nzb dialog to improve performance ([046562d](https://github.com/Tensai75/NZBDonkey/commit/046562decaf2ad6a519bc8fd17cb55072513e86a))
* parallelise archive extraction for improved performance ([c67591f](https://github.com/Tensai75/NZBDonkey/commit/c67591f38cc8c30ec29abc973495d3db9bcbe5f6))
* use an offscreen document for URL.createObjectURL in Chrome ([5d52ede](https://github.com/Tensai75/NZBDonkey/commit/5d52ede17f78c76da538b3284557802589b879aa))
* use the heartbeat to immediately remove tabs from the tab relationship map ([db463f7](https://github.com/Tensai75/NZBDonkey/commit/db463f7f58083af5dc607fa354dc5397bf949845))


### Features

* add custom HTTP headers support for NZB file targets ([44bd396](https://github.com/Tensai75/NZBDonkey/commit/44bd3962fa2499efd2b4bf596efb525fc71db351))

## [1.5.2](https://github.com/Tensai75/NZBDonkey/compare/v1.5.1...v1.5.2) (2026-03-27)


### Bug Fixes

* extend maxTotalExpansions for XML parsing ([3927774](https://github.com/Tensai75/NZBDonkey/commit/3927774854d2628c43c730cc65df9620c01284fb))

## [1.5.1](https://github.com/Tensai75/NZBDonkey/compare/v1.5.0...v1.5.1) (2026-03-24)


### Bug Fixes

* determine the redirect URL by racing all available URLs ([46659d5](https://github.com/Tensai75/NZBDonkey/commit/46659d5c3c3bf4bcd6bfe0fa7012cee2518a9b8d)), closes [#122](https://github.com/Tensai75/NZBDonkey/issues/122)

# [1.5.0](https://github.com/Tensai75/NZBDonkey/compare/v1.4.5...v1.5.0) (2025-12-21)


### Features

* add support for interception of .gz, .tar, and .tar.gz files ([25731d7](https://github.com/Tensai75/NZBDonkey/commit/25731d7ded6e1fc6b369320baf20124b6a41d525))

## [1.4.5](https://github.com/Tensai75/NZBDonkey/compare/v1.4.4...v1.4.5) (2025-12-15)


### Bug Fixes

* fix for interception domain edit dialog ([820c433](https://github.com/Tensai75/NZBDonkey/commit/820c433e03323d12753183b90fc82e7e71f43fdc))
* have getActiveDomains respect global activation setting ([fc020a5](https://github.com/Tensai75/NZBDonkey/commit/fc020a5bdb7db46f852d878c41f1489d2f2af1b4))
* simplify interception by processing requests directly ([98b0e77](https://github.com/Tensai75/NZBDonkey/commit/98b0e77d4e299669a1eb91920f2a6823e49124f2))

## [1.4.4](https://github.com/Tensai75/NZBDonkey/compare/v1.4.3...v1.4.4) (2025-12-13)


### Bug Fixes

* fix null check logic in getFilenameFromResponse ([8d3c91d](https://github.com/Tensai75/NZBDonkey/commit/8d3c91d297e07c8a3833df505781442430c410be))

## [1.4.3](https://github.com/Tensai75/NZBDonkey/compare/v1.4.2...v1.4.3) (2025-12-13)


### Bug Fixes

* correct handling of UTF-8 filenames during interception ([66e3356](https://github.com/Tensai75/NZBDonkey/commit/66e3356855c3406d59d979c3a163466bdfa8cb92)), closes [#101](https://github.com/Tensai75/NZBDonkey/issues/101)
* fix for an intermittent bug in Chrome resulting in incorrect window size ([0d2c6d7](https://github.com/Tensai75/NZBDonkey/commit/0d2c6d79b8cf5238a1cd2dc4727fe5263c3421eb))
* prevent duplicate domains in interception settings ([c3bb8c6](https://github.com/Tensai75/NZBDonkey/commit/c3bb8c6a27ed9822bf9b946d8f4c795792cfa960))
* use redirect to 204 instead of block for interception ([46b0c5e](https://github.com/Tensai75/NZBDonkey/commit/46b0c5ee266b24f88fc181624268994ebc5fe319))

## [1.4.2](https://github.com/Tensai75/NZBDonkey/compare/v1.4.1...v1.4.2) (2025-10-26)

### Bug Fixes

- **torbox:** fix for api path typo ([bd378fc](https://github.com/Tensai75/NZBDonkey/pull/90/commits/bd378fce2650a7ed400cedd1d0c4fbeef88020e4))
- use psl for base domain resolution ([e432096](https://github.com/Tensai75/NZBDonkey/pull/89/commits/e432096076b358640f3b3d59e683b23fd46aef47))

## [1.4.1](https://github.com/Tensai75/NZBDonkey/compare/v1.4.0...v1.4.1) (2025-09-17)

### Bug Fixes

- **interception:** don't discard the file if the file extension is unknown ([8b2be37](https://github.com/Tensai75/NZBDonkey/commit/8b2be3755312f2e476dc065a357b982bc346825e))
- **premiumize.me:** don't add filename to nzb file blob ([9586333](https://github.com/Tensai75/NZBDonkey/commit/958633353e913717e64e56e8ac2a036b3e050376)), closes [#87](https://github.com/Tensai75/NZBDonkey/issues/87)

# [1.4.0](https://github.com/Tensai75/NZBDonkey/compare/v1.3.0...v1.4.0) (2025-08-30)

### Bug Fixes

- fix for some minor display errors ([20da4c6](https://github.com/Tensai75/NZBDonkey/commit/20da4c6916105f3056c8d5b077452a9ecc84c73e))
- improved handling of archives with multiple NZB files. ([6447cbe](https://github.com/Tensai75/NZBDonkey/commit/6447cbefdc1de610c64e31fba8f4c8a8f1b62b44))
- make text analysis regexp more consistent ([06491f0](https://github.com/Tensai75/NZBDonkey/commit/06491f02dda0ba6dd95e4cde4932b37d573d13c3))
- only create NZB file object if extraction was successful ([aaeb0df](https://github.com/Tensai75/NZBDonkey/commit/aaeb0df71507e4d4d4144c69ff76ec9346c29b4d))
- switch to lazy loading of debug log entries to prevent freezing with large logs ([38b49dd](https://github.com/Tensai75/NZBDonkey/commit/38b49dd8a98c58561ee1bc0809bb206a27cb7e65))
- switch to lazy loading of NZB file log entries to prevent freezing with large logs ([7115af6](https://github.com/Tensai75/NZBDonkey/commit/7115af69b6bedd9fe348dba86f1bb3f6e04af609))
- use global listeners and free the memory early to help GC ([71cb780](https://github.com/Tensai75/NZBDonkey/commit/71cb780a595671a53386a0229ff194635cb016eb))
- use semaphores to limit concurrent pushes ([2ee93f4](https://github.com/Tensai75/NZBDonkey/commit/2ee93f49b30f08c13be323d0d0800447b61faebb))
- use the API parameter to send the password to sabnzbd ([3617f5e](https://github.com/Tensai75/NZBDonkey/commit/3617f5ebff293af259bcad70717b91c821952b0e))

### Features

- add filters and search to the NZB file log ([d6ccc1e](https://github.com/Tensai75/NZBDonkey/commit/d6ccc1efb38e9af743fd018a9538747f3b21c61e))
- make the easynews URLs remotely updatable ([61ddeb3](https://github.com/Tensai75/NZBDonkey/commit/61ddeb3160b4ffff18d42ce0fe18a662200569b1))
- make timeout user configurable ([7887101](https://github.com/Tensai75/NZBDonkey/commit/7887101eb7c20f7e0dc7a9cc4970907f9d5882fa))
- new option to merge NZB files from same poster ([ab175ed](https://github.com/Tensai75/NZBDonkey/commit/ab175ed10395e53fca13cd2aa1c9786d2fd13e03))

# [1.3.0](https://github.com/Tensai75/NZBDonkey/compare/v1.2.2...v1.3.0) (2025-08-10)

### Features

- automatic updating of predefined search engines and domains ([a421f3a](https://github.com/Tensai75/NZBDonkey/commit/a421f3a56ff417c33fd52ef99124fab10b14e1e1))
- **interception:** use declarativeNetRequest to block requests ([951ed43](https://github.com/Tensai75/NZBDonkey/commit/951ed434e2cfc0dcf0229cabe9ee1d4d6a24eaa2))

## [1.2.2](https://github.com/Tensai75/NZBDonkey/compare/v1.2.1...v1.2.2) (2025-06-28)

### Bug Fixes

- better handling of text nodes in selected text ([7397eee](https://github.com/Tensai75/NZBDonkey/commit/7397eee762e44c33e5358f8576980fc60b0741ef))
- don't clear storage on install ([931807d](https://github.com/Tensai75/NZBDonkey/commit/931807daac900701366cc7978957af7ac0ed6b94)), closes [#70](https://github.com/Tensai75/NZBDonkey/issues/70)

## [1.2.1](https://github.com/Tensai75/NZBDonkey/compare/v1.2.0...v1.2.1) (2025-06-21)

### Bug Fixes

- allow single host names in the base domain validation ([47704f3](https://github.com/Tensai75/NZBDonkey/commit/47704f325a5f85d82e75ae6cea6ff964fb160fda))
- allow trailing dot in host names ([fa01a58](https://github.com/Tensai75/NZBDonkey/commit/fa01a588c4811723eddf31053c2f7ae0f08a5f8e)), closes [#68](https://github.com/Tensai75/NZBDonkey/issues/68)
- use own html-to-text conversion for better accuracy of text selection analysis ([3b3c682](https://github.com/Tensai75/NZBDonkey/commit/3b3c6820205243cc37d395c9dd38fcdd9aa4c6e0))

# [1.2.0](https://github.com/Tensai75/NZBDonkey/compare/v1.1.0...v1.2.0) (2025-05-31)

### Bug Fixes

- correctly calculate content height for popup windows ([3e8ee66](https://github.com/Tensai75/NZBDonkey/commit/3e8ee66122bad93d3d3f2906a5f734f20d4a28e4)), closes [#54](https://github.com/Tensai75/NZBDonkey/issues/54)
- request host permission if not yet granted ([835a526](https://github.com/Tensai75/NZBDonkey/commit/835a52666c31afae438d3fffb3b80f8b4c95a484))
- use the background script to make the connection test request ([14963a2](https://github.com/Tensai75/NZBDonkey/commit/14963a20f6078e13a0eb4a58ae50787f284c877f))

### Features

- addition of torbox.app as another destination for nzb files ([ec031df](https://github.com/Tensai75/NZBDonkey/commit/ec031df36df9fdbcfab244f8c06b7cb52e76280f))

# [1.1.0](https://github.com/Tensai75/NZBDonkey/compare/v1.0.0...v1.1.0) (2025-05-23)

### Bug Fixes

- always register context menus upon start of the background script ([30d91b8](https://github.com/Tensai75/NZBDonkey/commit/30d91b8c35aa4f3832b7ea7fbc2fbd3b32ddda76))
- correction of non-asynchronous error handling during settings migration ([97359fd](https://github.com/Tensai75/NZBDonkey/commit/97359fd93b091aea82ae2e46038096bdb4b84962))
- correctly parse file name in content-disposition header ([4733a43](https://github.com/Tensai75/NZBDonkey/commit/4733a43dfc3ebeb23783d08bb77cf2ed59640c95))
- **interception:** add navigate navigation event listener ([68d07ae](https://github.com/Tensai75/NZBDonkey/commit/68d07aef8c07f0aac27918ad846fd94a4db07c24))
- set focus to the title field in the nzb file dialog ([f66e42b](https://github.com/Tensai75/NZBDonkey/commit/f66e42b112d55d5a6fd8bdd5510c37baabed8ca0))
- show notification when search is started ([351717e](https://github.com/Tensai75/NZBDonkey/commit/351717ed0842f6124e46afd9086f4f259d40cdaf))
- **synology:** do not double URI encode the credentials ([154d5bb](https://github.com/Tensai75/NZBDonkey/commit/154d5bbe027cfc9d31bdadd01dc7b928a7eb37db))

### Features

- add the category to the meta data of the nzb file for targets that support categories ([304aada](https://github.com/Tensai75/NZBDonkey/commit/304aadaa9fb044e5526cc0f1e211f8fcd146eda8))
- **interception:** add interception of already initiated downloads ([3c0b1c9](https://github.com/Tensai75/NZBDonkey/commit/3c0b1c9a645e697d2a479cfc71fdc2b912a906dc))
- **nzbfile:** filter to remove unwanted files from the nzb file ([8a9dbfc](https://github.com/Tensai75/NZBDonkey/commit/8a9dbfcbf0ea49380a01d80434ae143db2a5f43f))

# 1.0.0 (2025-05-07)

### Features

- Complete rewrite of the code base and compatibility with Manifest v3 ([1a3c4db](https://github.com/Tensai75/NZBDonkey/commit/1a3c4db29795ec2e72d5c1f7834173ddd7e1dfec))

### BREAKING CHANGES

- Complete rewrite of the code base and compatibility with Manifest v3

### New features:

- manifest v3 support
- configuration of several different NZB file targets
- individual category configuration for each target
- new target "JDownloader2"
- search the search engines in parallel or sequential
- new search engine "Easynews" (requires access credentials)
- archive support for NZB file download interception (rar, zip, 7z)
- light/dark mode according to system settings
- ...
