# REST API Examples

JavaScript examples for the ELO Indexserver REST API. They run in the browser
(with HTML pages that provide the referenced input elements) or, after
adaptation, in Node.js 18+ (`fetch`/`FormData` instead of `XMLHttpRequest`).

## Conventions

- `config.js` defines the connection (`ixUrl`, `authenticationMethod`,
  `clientInfo`, `parentId`). The credentials are demo placeholders; load real
  values from the environment.
- `rest-call.js` defines the global `xhr` helper: `restcall(path, params)`,
  `restcallWithStreams(path, params, files)`,
  `download(url)`, `purgeSord(objId)`.
- `login.js` authenticates and loads the constants into the global `CONST`.
  All other examples assume this has happened.
- `find-loop.js` defines `findSords(findInfo, sordZ)`, used by the search
  examples.

## Catalog

| File | Topic | Main operations | Guide |
| --- | --- | --- | --- |
| [config.js](javascript/config.js) | Configuration | | [Authentication](../../knowledge/guides/authentication.md) |
| [login.js](javascript/login.js) | API Key, Bearer, Basic login; constants | `login`, `getConstants` | [Authentication](../../knowledge/guides/authentication.md) |
| [rest-call.js](javascript/rest-call.js) | Request helper, multipart upload, download, purge | `deleteSord` | [Indexserver](../../knowledge/concepts/indexserver.md) |
| [base64.js](javascript/base64.js) | UTF-8 safe Base64 | | [Documents](../../knowledge/guides/documents.md) |
| [insert-folder.js](javascript/insert-folder.js) | Create a folder | `createSord`, `checkinSord`, `checkoutSord` | [Folders](../../knowledge/guides/folders.md) |
| [insert-path.js](javascript/insert-path.js) | Create a folder path | `checkinSordPath` | [Folders](../../knowledge/guides/folders.md) |
| [find-by-id.js](javascript/find-by-id.js) | Address one object by ID, GUID, `ARCPATH:`, `FSPATH:` or `OKEY:` | `checkoutSord` | [Folders](../../knowledge/guides/folders.md) |
| [insert-document.js](javascript/insert-document.js) | Upload and download a document | `createDoc`, `checkinDocEnd` | [Documents](../../knowledge/guides/documents.md) |
| [insert-doc-att.js](javascript/insert-doc-att.js) | Document with attachment | `checkinDocEnd`, `checkoutDoc` | [Documents](../../knowledge/guides/documents.md) |
| [write-map.js](javascript/write-map.js) | Map values, BLOBs, streams | `checkinMap`, `checkoutMap` | [Documents](../../knowledge/guides/documents.md) |
| [metadata-gen1.js](javascript/metadata-gen1.js) | Gen1 mask and `objKeys` | `createDocMask`, `checkinDocMask` | [Metadata Gen1](../../knowledge/guides/metadata-gen1.md) |
| [metadata-gen2.js](javascript/metadata-gen2.js) | Gen2 aspects and aspect mask | `createAspect`, `createAspectAssoc`, `createAspectMask` | [Metadata Gen2](../../knowledge/guides/metadata-gen2.md) |
| [localization.js](javascript/localization.js) | Create and find translation terms | `checkinTranslateTerms`, `findFirstTranslateTerms`, `findNextTranslateTerms` | [Metadata Gen2](../../knowledge/guides/metadata-gen2.md) |
| [users.js](javascript/users.js) | Create a user with a client type and a group, add the user to the group, find and delete them | `createUser`, `checkinUser`, `checkoutUser`, `findFirstUsers`, `findNextUsers`, `deleteUser` | |
| [config-files.js](javascript/config-files.js) | Upload a file (Base64 in `FileData.data`) into the initdata directory, list and find it, delete it | `checkinConfigFiles`, `findFirstConfigFiles`, `findNextConfigFiles`, `deleteConfigFiles` | |
| [process-ocr.js](javascript/process-ocr.js) | Check OCR availability, query languages, recognize text of an uploaded file (multipart/form-data) and of a repository document (synchronous) | `processOcr` | |
| [find-loop.js](javascript/find-loop.js) | Paged search helper | `findFirstSords`, `findNextSords`, `findClose` | [Pagination](../../knowledge/patterns/pagination.md) |
| [find-children.js](javascript/find-children.js) | Direct children | `findChildren` | [Search](../../knowledge/guides/search.md) |
| [find-descendants.js](javascript/find-descendants.js) | All descendants | `findChildren.endLevel` | [Search](../../knowledge/guides/search.md) |
| [find-fulltext.js](javascript/find-fulltext.js) | Full text and index field search | `findByESearch` | [Search](../../knowledge/guides/search.md) |
| [find-metadata.js](javascript/find-metadata.js) | Gen1 index search | `findByIndex` | [Search](../../knowledge/guides/search.md) |
| [find-aspects.js](javascript/find-aspects.js) | Gen2 aspect search | `findByIndex.aspects` | [Search](../../knowledge/guides/search.md) |
| [create-reference.js](javascript/create-reference.js) | Create and delete a reference | `refSord`, `deleteSord` | [Folders](../../knowledge/guides/folders.md) |
| [move-sord.js](javascript/move-sord.js) | Move an object | `refSord` | [Folders](../../knowledge/guides/folders.md) |
| [workflow.js](javascript/workflow.js) | Start workflows, find and forward tasks | `startWorkFlow`, `startAdHocWorkFlow`, `beginEditWorkFlowNode`, `endEditWorkFlowNode` | [Workflows](../../knowledge/guides/workflows.md) |
| [invoke-rf.js](javascript/invoke-rf.js) | Call a registered function | `executeRegisteredFunctionString` | |
| [workspace-template.js](javascript/workspace-template.js) | Create a workspace template via the ELO Spaces plugin (not part of the Indexserver OpenAPI); [workspace-template.schema.json](javascript/workspace-template.schema.json) is the JSON Schema of the template object; `serializeWorkspaceTemplate`/`deserializeWorkspaceTemplate` convert `viewArea.views` and `treeArea.trees` (filter trees) from and to the plugin's `viewArea¶views¶<mask GUID>¶tabs` and `treeArea¶trees` keys | `POST /plugin/de.elo.ix.plugin.rest/com.elo.spaces/config/template/{packageGuid}/workspace/{level}` | |

## Running

### Browser

1. Load `config.js`, `rest-call.js`, `login.js`, and the example in an HTML page
   served from the Indexserver origin or with CORS enabled.
2. Adjust `config.ixUrl` and the credentials.
3. Call `login(user, password, method)`, then the example function.
4. Check the browser console for results.

### Node.js

Replace `XMLHttpRequest` in `rest-call.js` with `fetch` and `FormData`/`Blob`,
remove DOM access (`document.getElementById`), and call the example functions
from an async main function.

## Validation

```bash
scripts/validate-examples.sh
```

checks the syntax of all examples with `node --check`.
