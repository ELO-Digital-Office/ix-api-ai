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
    roles: {
        '(26A1A081-2E70-4C4A-A538-17575F5D5C06)': {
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
        '(60023336-A04A-4BF9-941E-894C93E6FA4A)': {
            guid: '(60023336-A04A-4BF9-941E-894C93E6FA4A)',
            label: 'Administrator',
            identifier: 'ADMINISTRATOR',
            labelTranslationKey: "WORKSPACE.ROLE.ADMINISTRATOR",
            isMain: true,
            acl: [
                "WL",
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
        '(7802CFDA-ECFC-4DE4-ADB7-AD6389B4713B)': {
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
        '(BA8C9071-537C-45DA-A672-BC6C43C67664)': {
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
    },
    maskUsages: {
        '(6E4752E5-3D90-4963-B71F-59F9FB8FEFC1)': {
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
    },
    viewArea: {
        views: {
            '64C5DA01-E936-9C2B-1F8E-EAF874ED62A0': {
                tabs: {
                    '(55F6B6A8-500D-41DA-9A9D-04884E316000)': {
                        guid: '(55F6B6A8-500D-41DA-9A9D-04884E316000)',
                        type: 'table',
                        titleTranslationKey: "PWORKSPACE1.WORKSPACE_VIEW.NEW_WORKSPACE_TYPE.NEW_TABLE_1",
                        config: {
                            columns: {
                                'f136b079-894f-fe51-e565-ab7f844139a4': {
                                    guid: "f136b079-894f-fe51-e565-ab7f844139a4",
                                    field: "name",
                                    displayName: "Short name",
                                    type: "elo.base.Text",
                                    aspectAssocField: "name"
                                },
                                '628dcf5d-d37d-e57c-c8b8-e855241ec2e2': {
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
                                '8878c162-9c6e-2788-0f85-bc3840ab627d': {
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
                            }
                        }
                    }
                }
            }
        }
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
 * Creates a workspace template (workspace type) with the ELO Spaces plugin.
 * The endpoint is not part of the IXServicePortIF but of the plugin `com.elo.spaces`, which is
 * reached through the REST plugin `de.elo.ix.plugin.rest`. It is not described in the OpenAPI definition.
 * Requires config.js, rest-call.js, and login.js, the ADMIN privilege, and an existing package (see package-gen2.js).
 *
 * @param {string} packageGuid GUID of the package (`PackageData#guid`) the template belongs to.
 * @param {string} templateId Template ID, see makeWorkspaceTemplateId().
 * @param {string} displayNameTranslationKey Translation key of the template title.
 * @param {number} [level=100] Package level of the template, 0..999 (100 = Basic, see package-gen2.js). The plugin rejects 1000 and above with HTTP 400.
 * @param {Object} [templateConfig={}] Further template configuration, merged into {@link WorkspaceTemplateRequest}.
 * @returns {Promise<string>} GUID of the new template.
 * @throws {Error} If the HTTP status is not 200, for example 400 (invalid level or body),
 *   401/403 (missing rights), or 404 (plugin not installed).
 */
async function createWorkspaceTemplate(packageGuid, templateId, displayNameTranslationKey, level, templateConfig) {

    level = level === undefined ? 100 : level;

    var spaces = xhr.rplugin(SPACES_PLUGIN_ID);
    var path = '/config/template/' + packageGuid + '/' + COMPONENT_WORKSPACE + '/' + level;

    /** @type {WorkspaceTemplateRequest} */
    var body = Object.assign({}, templateConfig, {
        templateId: templateId,
        templateDisplayNameTranslationKey: displayNameTranslationKey
    });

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
