/**
 * Request body of the template creation. The plugin stores the whole object as the template
 * configuration; only the display name key is required by the clients.
 *
 * @typedef {Object} WorkspaceTemplateRequest
 * @property {string} templateId Identifier of the template: package namespace, `WORKSPACE`, and an identifier,
 *   separated by underscores, for example `MYPACKAGE_WORKSPACE_CONTRACT`. Dots are not allowed. See makeWorkspaceTemplateId().
 * @property {string} templateDisplayNameTranslationKey Translation key of the template title.
 *   Clients read the title through this key and expect it to exist. The plugin treats a missing key as an empty string.
 * @property {Array<Object>} [roles] Workspace roles. If omitted, the plugin adds its standard roles
 *   because the component is `workspace`.
 */

/**
 * Response of the template creation.
 *
 * @typedef {Object} WorkspaceTemplateResult
 * @property {string} templateGuid GUID of the new template, for example `(51A7E954-FB87-4965-ABED-5F0CEA648A3F)`.
 */

/**
 * Plugin ID of the ELO Spaces plugin.
 */
const SPACES_PLUGIN_ID = 'com.elo.spaces';

/**
 * The ELO Spaces plugin can create and manage workspace and teamspace templates.
 */
const COMPONENT_WORKSPACE = 'workspace';
const COMPONENT_TEAMSPACE = 'teamspace';

/**
 * Workspace template example definition.
 */
var workspaceTemplate = {
    templateId: 'NEW_WORKSPACE_TYPE',
    templateDisplayName: "My Workspace Type1",
    templateDisplayNameTranslationKey: 'PWORKSPACE1.WORKSPACE.NEW_WORKSPACE_TYPE',
    packageName: '(60006AC7-1216-4E14-9507-87188D208D98)',
    level: 100,
    aclList: ['(E10E1000-E100-E100-E100-E10E10E10E41)',
        '(48A4D2E0-F94F-5AC9-B3FD-5F8EFC41A904)'],
    defaultRole: 'MEMBER',
    roles: [
        {
            guid: '(26A1A081-2E70-4C4A-A538-17575F5D5C06)',
            name: 'Destroyer',
            identifier: 'NEW_ROLE_1',
            nameTranslationKey: 'PWORKSPACE1.WORKSPACE_ROLE.NEW_WORKSPACE_TYPE.NEW_ROLE_1',
            isMain: false,
            acl: [
                "D",
                "WL",
                "R"
            ],
            xacl: [
                "R",
                "W",
                "D",
                "E",
                "L"
            ],
            allowedBusinessObjectsToCreate: [
                "ALLOW_NEW_MASKS_AND_CHECK_EXCLUDED"
            ],
            excludedBusinessObjectsToCreate: [
            ],
            excludedActionGuids: [
            ],
            newOriginalName: 'Workspace.NEW_ROLE_1.(60006AC7-1216-4E14-9507-87188D208D98)',
            roleConfigInfoBoxRegardingFlowsActions: null,
            noAvailableFlowsActions: null,
            roleConfigInfoBox: null,
        },
        {
            guid: '(60023336-A04A-4BF9-941E-894C93E6FA4A)',
            label: 'Administrator',
            identifier: 'ADMINISTRATOR',
            labelTranslationKey: "WORKSPACE.ROLE.ADMINISTRATOR",
            isMain: true,
            acl: [
                "W",
                "E",
                "D",
                "P"
            ],
            xacl: [
                "R",
                "W",
                "D",
                "E",
                "L",
                "P"
            ],
            allowedBusinessObjectsToCreate: [
                "ALLOW_NEW_MASKS_AND_CHECK_EXCLUDED"
            ]
        },
        {
            guid: '(7802CFDA-ECFC-4DE4-ADB7-AD6389B4713B)',
            label: 'Member',
            identifier: 'MEMBER',
            labelTranslationKey: "WORKSPACE.ROLE.MEMBER",
            isMain: false,
            isDefault: true,
            acl: [
                "R",
                "L"
            ],
            xacl: [
                "R",
                "W",
                "D",
                "E",
                "L"
            ],
            allowedBusinessObjectsToCreate: [
                "ALLOW_NEW_MASKS_AND_CHECK_EXCLUDED"
            ]
        },
        {
            guid: '(BA8C9071-537C-45DA-A672-BC6C43C67664)',
            name: 'Operator',
            identifier: 'NEW_ROLE_2',
            nameTranslationKey: "PWORKSPACE1.WORKSPACE_ROLE.NEW_WORKSPACE_TYPE.NEW_ROLE_2",
            isMain: false,
            isDefault: false,
            acl: [
                "R",
                "L"
            ],
            xacl: [
                "R",
                "W",
                "D",
                "E",
                "L"
            ],
            allowedBusinessObjectsToCreate: [
                "ALLOW_NEW_MASKS_AND_CHECK_EXCLUDED"
            ],
            excludedBusinessObjectsToCreate: [
            ],
            excludedActionGuids: [
            ],
            newOriginalName: 'Workspace.NEW_ROLE_2.(60006AC7-1216-4E14-9507-87188D208D98)',
            roleConfigInfoBoxRegardingFlowsActions: null,
            noAvailableFlowsActions: null,
            roleConfigInfoBox: null,
        },
    ],
    masks: [
        {
            guid: '(6E4752E5-3D90-4963-B71F-59F9FB8FEFC1)',
            maskGuid: '(64C5DA01-E936-9C2B-1F8E-EAF874ED62A0)',
            created: true,
            maskName: "BC Lieferant",
            packageName: "",
            sordType: 0,
            deleted: false,
            displayName: "BC Lieferant",
            titleTranslationKey: "PWORKSPACE1.WORKSPACE_DOCMASK_PLURAL.NEW_WORKSPACE_TYPE.UNKNOWN.UNKNOWN",
            functionNameTranslationKey: "PWORKSPACE1.WORKSPACE_FUNCTION_NAME.NEW_WORKSPACE_TYPE.UNKNOWN.UNKNOWN",
            functionTooltipTranslationKey: "PWORKSPACE1.WORKSPACE_FUNCTION_TOOLTIP.NEW_WORKSPACE_TYPE.UNKNOWN.UNKNOWN",
            includeChildrenMasks: true,
            functionName: "Neuer Lieferant",
            functionTooltip: "Neuen Lieferant erstellen",
            title: "Lieferanten"
        }
    ],
    viewArea: {
        views: [
            {
                maskGuid: '(64C5DA01-E936-9C2B-1F8E-EAF874ED62A0)',
                tabs: [
                    {
                        guid: '(55F6B6A8-500D-41DA-9A9D-04884E316000)',
                        type: 'table',
                        titleTranslationKey: "PWORKSPACE1.WORKSPACE_VIEW.NEW_WORKSPACE_TYPE.NEW_TABLE_1",
                        config: {
                            columns: [
                                {
                                    guid: "f136b079-894f-fe51-e565-ab7f844139a4",
                                    field: "name",
                                    displayName: "Short name",
                                    type: "elo.base.Text",
                                    aspectAssocField: "name"
                                },
                                {
                                    guid: "628dcf5d-d37d-e57c-c8b8-e855241ec2e2",
                                    field: "KOMMUNIKATION¶EMAIL",
                                    displayName: "E-Mail",
                                    type: "elo.base.Text",
                                    aspectAssocField: "KOMMUNIKATION¶EMAIL",
                                    aspectName: "BCLieferantKommunikation",
                                    aspectAssocName: "KOMMUNIKATION",
                                    aspectAssocDisplayName: "Kommunikation",
                                    aspectGuid: "(F7476C76-7C91-9161-EBE0-7156F78C8F55)",
                                    name: "E-Mail"
                                },
                                {
                                    field: "KOMMUNIKATION¶TELEFON",
                                    nameTranslationKey: "Telefon",
                                    displayName: "Telefon",
                                    aspectName: "BCLieferantKommunikation",
                                    aspectAssocName: "KOMMUNIKATION",
                                    aspectAssocDisplayName: "Kommunikation",
                                    aspectGuid: "(F7476C76-7C91-9161-EBE0-7156F78C8F55)",
                                    type: "",
                                    aspectAssocField: "KOMMUNIKATION¶TELEFON",
                                    guid: "8878c162-9c6e-2788-0f85-bc3840ab627d",
                                    name: "Telefon"
                                }
                            ]
                        }
                    }
                ]
            }
        ]
    },
    treeArea: {
        trees: [
            {
                // A filter tree: top-level node with the mask filter and a fixed level.
                guid: '(3F1C2A7B-6D6E-4C57-9E43-2E1A9B7C5D10)',
                identifier: 'ALL_SUPPLIERS',
                titleTranslationKey: 'PWORKSPACE1.WORKSPACE_FILTERTREE.NEW_WORKSPACE_TYPE.ALL_SUPPLIERS',
                isTreeIconsEnabled: false,
                filters: [
                    { type: 'mask', value: '(64C5DA01-E936-9C2B-1F8E-EAF874ED62A0)' },
                    // Only entries of this workspace. Omit this filter to show entries of other workspaces, too.
                    { type: 'spaceGuid', value: '%WORKSPACE_GUID%' }
                ],
                includeChildMasks: true,
                children: [
                    {
                        // A level refines the filter of its parent.
                        identifier: 'WITH_PHONE',
                        titleTranslationKey: 'PWORKSPACE1.WORKSPACE_LEVEL.NEW_WORKSPACE_TYPE.WITH_PHONE',
                        filters: [
                            { type: 'oneof', key: 'KOMMUNIKATION¶TELEFON', values: ['0711 1234', '0711 5678'] }
                        ],
                        children: []
                    }
                ]
            },
            {
                // A listing: the workspace creates a level for each value of the field.
                guid: '(8B2D4E6F-1A3C-4B5D-8F70-9C1E2D3A4B5C)',
                identifier: 'SUPPLIERS_BY_EMAIL',
                titleTranslationKey: 'PWORKSPACE1.WORKSPACE_FILTERTREE.NEW_WORKSPACE_TYPE.SUPPLIERS_BY_EMAIL',
                isTreeIconsEnabled: false,
                filters: [
                    { type: 'mask', value: '(64C5DA01-E936-9C2B-1F8E-EAF874ED62A0)' },
                    { type: 'spaceGuid', value: '%WORKSPACE_GUID%' }
                ],
                includeChildMasks: true,
                dynChildren: {
                    aggregate: { type: 'terms', scope: { type: 'field', key: 'KOMMUNIKATION¶EMAIL' } },
                    displayCount: true
                }
            }
        ]
    }
};

/**
 * Builds the template ID from the package namespace, the component, and an identifier.
 *
 * @param {string} packageNamespace Namespace of the package (`PackageData#namespace`).
 * @param {string} identifier Identifier of the template. Only upper case letters, underscores, and digits are allowed.
 * @returns {string} Template ID, for example `MYPACKAGE_WORKSPACE_CONTRACT`.
 * @throws {Error} If the identifier contains other characters.
 */
function makeWorkspaceTemplateId(packageNamespace, identifier) {
    if (!/^[A-Z0-9_]+$/.test(identifier)) {
        throw new Error('Invalid template identifier: ' + identifier);
    }
    return packageNamespace + '_' + COMPONENT_WORKSPACE.toUpperCase() + '_' + identifier;
}


/**
 * Prefix and suffix of the configuration key that holds the tabs of one view.
 * The plugin stores the tabs of the view of a mask under `viewArea¶views¶<mask GUID without parentheses>¶tabs`.
 */
const VIEW_TABS_KEY_PREFIX = 'viewArea\u00B6views\u00B6';
const VIEW_TABS_KEY_SUFFIX = '\u00B6tabs';

/**
 * Configuration key under which the plugin stores the filter trees and groupings: `treeArea¶trees`.
 */
const TREES_KEY = 'treeArea\u00B6trees';

/**
 * Key of the GUID of roles, masks, tabs, and tree nodes in the template object and in the plugin's format.
 */
const GUID_KEY = 'guid';
const PLUGIN_GUID_KEY = '$$guid';

/**
 * Key that marks a grouping among the tree nodes in the template object and in the plugin's format.
 */
const GROUPING_KEY = 'isGrouping';
const PLUGIN_GROUPING_KEY = '$isGrouping';

/**
 * Renames a key in each object of an array and keeps the order of the keys.
 * The input is not modified.
 *
 * @param {Array<Object>|undefined} items Objects to copy. `undefined` is returned unchanged.
 * @param {string} from Current key.
 * @param {string} to New key.
 * @param {boolean} [recursive=false] True also renames the key in the array `children` of each object.
 * @returns {Array<Object>|undefined} Copies of the objects with the renamed key.
 */
function renameKeys(items, from, to, recursive) {
    if (!Array.isArray(items)) {
        return items;
    }
    return items.map(function (item) {
        var copy = {};
        for (var key of Object.keys(item)) {
            copy[key === from ? to : key] = item[key];
        }
        if (recursive && copy.children) {
            copy.children = renameKeys(copy.children, from, to, true);
        }
        return copy;
    });
}

/**
 * Transforms a workspace template into the format that the plugin expects.
 * The template object, see workspace-template.schema.json, has the views as array `viewArea.views` with the
 * mask GUID in `maskGuid`. The plugin stores each view under its own key
 * `viewArea¶views¶<mask GUID without parentheses>¶tabs`. It stores `treeArea.trees` under the key `treeArea¶trees`.
 * The member `guid` of roles, masks, tabs, and tree nodes is named `$$guid` in the plugin's format,
 * and `isGrouping` of tree nodes is named `$isGrouping`.
 * The input is not modified. Other members of `viewArea` and `treeArea` are not supported by the plugin and are dropped.
 *
 * @param {Object} template Workspace template with `viewArea.views` as array.
 * @returns {Object} Copy of the template without `viewArea` and `treeArea` but with one `viewArea¶views¶…¶tabs`
 *   member per view and the member `treeArea¶trees`.
 * @throws {Error} If a view has no `maskGuid`.
 */
function serializeWorkspaceTemplate(template) {
    var body = Object.assign({}, template);
    delete body.viewArea;
    delete body.treeArea;
    if (body.roles) {
        body.roles = renameKeys(body.roles, GUID_KEY, PLUGIN_GUID_KEY);
    }
    if (body.masks) {
        body.masks = renameKeys(body.masks, GUID_KEY, PLUGIN_GUID_KEY);
    }

    if (template.treeArea && template.treeArea.trees) {
        var trees = renameKeys(template.treeArea.trees, GUID_KEY, PLUGIN_GUID_KEY, true);
        body[TREES_KEY] = renameKeys(trees, GROUPING_KEY, PLUGIN_GROUPING_KEY, true);
    }

    var views = (template.viewArea && template.viewArea.views) || [];
    for (var view of views) {
        if (!view.maskGuid) {
            throw new Error('A view requires the maskGuid.');
        }
        body[VIEW_TABS_KEY_PREFIX + view.maskGuid.replace(/[()]/g, '') + VIEW_TABS_KEY_SUFFIX] = renameKeys(view.tabs || [], GUID_KEY, PLUGIN_GUID_KEY);
    }
    return body;
}

/**
 * Transforms a workspace template received from the plugin into the format of workspace-template.schema.json.
 * This is the inverse of serializeWorkspaceTemplate(): every member `viewArea¶views¶<mask GUID>¶tabs` becomes an
 * entry of the array `viewArea.views`, and `treeArea¶trees` becomes `treeArea.trees`. The member `$$guid` of roles,
 * masks, tabs, and tree nodes becomes `guid`, and `$isGrouping` becomes `isGrouping`. The input is not modified.
 * Query the plugin with `entities=false&explode=false` to receive the flat keys.
 *
 * @param {Object} body Workspace template as sent to or received from the plugin.
 * @returns {Object} Copy of the template with `viewArea.views` as array. `viewArea` is omitted if there are no views, and `treeArea` if there are no trees.
 */
function deserializeWorkspaceTemplate(body) {
    var template = {};
    var views = [];

    for (var key of Object.keys(body)) {
        if (key.startsWith(VIEW_TABS_KEY_PREFIX) && key.endsWith(VIEW_TABS_KEY_SUFFIX)) {
            var maskGuid = key.substring(VIEW_TABS_KEY_PREFIX.length, key.length - VIEW_TABS_KEY_SUFFIX.length);
            views.push({ maskGuid: '(' + maskGuid + ')', tabs: renameKeys(body[key], PLUGIN_GUID_KEY, GUID_KEY) });
        } else if (key === TREES_KEY) {
            var trees = renameKeys(body[key], PLUGIN_GUID_KEY, GUID_KEY, true);
            template.treeArea = { trees: renameKeys(trees, PLUGIN_GROUPING_KEY, GROUPING_KEY, true) };
        } else {
            template[key] = body[key];
        }
    }

    if (views.length > 0) {
        template.viewArea = { views: views };
    }
    if (template.roles) {
        template.roles = renameKeys(template.roles, PLUGIN_GUID_KEY, GUID_KEY);
    }
    if (template.masks) {
        template.masks = renameKeys(template.masks, PLUGIN_GUID_KEY, GUID_KEY);
    }
    return template;
}


/**
 * Creates a workspace template (workspace type) with the ELO Spaces plugin.
 * The endpoint is not part of the IXServicePortIF but of the plugin `com.elo.spaces`, which is
 * reached through the REST plugin `de.elo.ix.plugin.rest`. It is not described in the OpenAPI definition.
 * Requires config.js, rest-call.js, and login.js, the ADMIN privilege, and an existing package (see package-gen2.js).
 *
 * @param {string} packageGuid GUID of the package (`PackageData#guid`) the template belongs to.
 * @param {string} templateId Template ID, see makeWorkspaceTemplateId().
 * @param {string} displayNameTranslationKey Translation key of the template title.
 * @param {number} [level=100] Package level of the template, 0..999 (100 = Basic, see package-gen2.js). The plugin rejects 1000 and above with HTTP 400.
 * @param {Object} [templateConfig={}] Further template configuration in the format of workspace-template.schema.json,
 *   merged into {@link WorkspaceTemplateRequest}. serializeWorkspaceTemplate() transforms `viewArea` before sending.
 * @returns {Promise<string>} GUID of the new template.
 * @throws {Error} If the HTTP status is not 200, for example 400 (invalid level or body),
 *   401/403 (missing rights), or 404 (plugin not installed).
 */
async function createWorkspaceTemplate(packageGuid, templateId, displayNameTranslationKey, level, templateConfig) {

    level = level === undefined ? 100 : level;

    var spaces = xhr.rplugin(SPACES_PLUGIN_ID);
    var path = '/config/template/' + packageGuid + '/' + COMPONENT_WORKSPACE + '/' + level;

    /** @type {WorkspaceTemplateRequest} */
    var body = serializeWorkspaceTemplate(Object.assign({}, templateConfig, {
        templateId: templateId,
        templateDisplayNameTranslationKey: displayNameTranslationKey
    }));

    try {
        // The plugin returns plain JSON without the result/exception envelope, so xhr.restcall cannot be used.
        var response = await spaces.post(path, JSON.stringify(body), 'application/json');
        /** @type {WorkspaceTemplateResult} */
        var result = JSON.parse(response.content);
        return result.templateGuid;
    } catch (error) {
        console.error('Failed to create workspace template:', error);
        throw error;
    }
}


/**
 * Example: creates a workspace template on level 100 of the package.
 *
 * @param {PackageData} packageData Package data as returned by createPackage() in package-gen2.js.
 * @returns {Promise<string>} GUID of the new template.
 */
async function createWorkspaceTemplateExample(packageData) {

    var templateId = makeWorkspaceTemplateId(packageData.namespace, 'CONTRACT');

    // The template ID doubles as translation key here; the translation term must be created separately (see localization.js).
    var templateGuid = await createWorkspaceTemplate(packageData.guid, templateId, templateId, 100);

    console.log('Workspace template created: ' + templateGuid);
    return templateGuid;
}
