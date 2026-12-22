/**
 * This example demonstrates the different ways to address an archive entry
 * with the objId parameter of checkoutSord.
 *
 * objId can be:
 *
 *   - numeric object ID:   "4711"                         (sord.id)
 *   - GUID:                "(E10E1000-E100-E100-E100-E10E10E10E30)"   (sord.guid)
 *   - absolute path:       "ARCPATH:/folder/subfolder/sord"
 *   - relative path:       "ARCPATH[parentId]:/subfolder/sord"
 *   - path with extension: "FSPATH:/folder/subfolder/sordname.ext"
 *   - Gen 1 index value:   "OKEY:objkey.name=objkey.data"
 *
 * Structure created below config.parentId:
 *
 *   findByIdExample-<timestamp>
 *     - sub
 *       - example.txt     <- document, found by all variants
 *
 * The same objId values are accepted by other parameters that address an
 * archive entry, e.g. parentId of createSord or objId of refSord.
 */
async function findByIdExample() {

	// Login, see login.js for details.
	// Make sure you have already read the constants into a global variable.

	var testName = 'findByIdExample-' + Date.now();
	var testFolderId = await insertFolder(config.parentId, testName);
	try {
		var subId = await insertFolder(testFolderId, 'sub');

		// The Gen 1 index value must identify the object, so make it unique.
		var indexValue = 'find-by-id-' + Date.now();
		var docId = await insertDocument(subId, 'example', 'txt', indexValue);

		// Read the new object once to get its GUID, its index field name
		// and the repository path of the test folder.
		var sord = await checkoutSord(docId);
		var testFolder = await checkoutSord(testFolderId);

		// Repository path of the test folder without the root element,
		// e.g. "/findByIdExample-1700000000000".
		var testFolderPath = testFolder.refPaths[0].path
			.filter(node => String(node.id) !== '1')
			.map(node => '/' + node.name)
			.join('');

		var objIds = {
			'object ID': String(sord.id),
			'GUID': sord.guid,
			'absolute path': 'ARCPATH:' + testFolderPath + '/sub/example',
			'relative path': 'ARCPATH[' + testFolderId + ']:/sub/example',
			'path with extension': 'FSPATH:' + testFolderPath + '/sub/example.txt',
			'Gen 1 index value': 'OKEY:' + sord.objKeys[0].name + '=' + indexValue
		};

		for (var [variant, objId] of Object.entries(objIds)) {
			var found = await checkoutSord(objId);
			if (String(found.id) !== String(sord.id)) {
				throw new Error('Wrong object for ' + variant + ' ' + objId + ', id=' + found.id);
			}
			console.log('found object', found.id, 'by', variant, objId);
		}

		return sord;
	}
	catch (error) {
		console.error(error);
		throw error;
	}
	finally {
		// Remove the whole example structure.
		await xhr.purgeSord(testFolderId);
	}
}

/**
 * Read an archive entry.
 * @param objId Object ID, GUID or a path/index value as described above.
 * @return Sord object.
 * @throws Error if no object is found for the given objId.
 */
async function checkoutSord(objId) {
	var editInfo = await xhr.restcall('IXServicePortIF/checkoutSord', {
		objId: String(objId),
		editInfoZ: CONST.EDIT_INFO.mbSord,
		lockZ: CONST.LOCK.NO
	});
	return editInfo.sord;
}

/**
 * Create a folder below the given parent.
 * @param parentId Parent ID, GUID or ARCPATH.
 * @param name Folder name.
 * @return Object ID of the new folder.
 */
async function insertFolder(parentId, name) {
	var editInfo = await xhr.restcall('IXServicePortIF/createSord', {
		parentId: String(parentId),
		maskId: CONST.DOC_MASK.GUID_FOLDER,
		editInfoZ: CONST.EDIT_INFO.mbSord
	});
	var sord = editInfo.sord;
	sord.name = name;
	return await xhr.restcall('IXServicePortIF/checkinSord', {
		sord: sord,
		sordZ: CONST.SORD.mbAll,
		unlockZ: CONST.LOCK.NO
	});
}

/**
 * Create a text document below the given parent.
 * @param parentId Parent ID, GUID or ARCPATH.
 * @param name Document name without extension.
 * @param extension File extension without dot.
 * @param indexValue Value of the first Gen 1 index field (objKeys[0]).
 * @return Object ID of the new document.
 */
async function insertDocument(parentId, name, extension, indexValue) {
	var editInfo = await xhr.restcall('IXServicePortIF/createDoc', {
		parentId: String(parentId),
		maskId: '',
		editInfoZ: CONST.EDIT_INFO.mbSord
	});
	var sord = editInfo.sord;
	sord.name = name;
	sord.objKeys[0].data = [indexValue];

	// The file name determines the extension used by FSPATH.
	var fileName = name + '.' + extension;
	sord.objKeys.push({
		id: CONST.DOC_MASK_LINE.ID_FILENAME,
		name: CONST.DOC_MASK_LINE.NAME_FILENAME,
		data: [fileName]
	});

	var files = [new File(['Hello ELO'], fileName, { type: 'text/plain' })];
	var doc = await xhr.restcallWithStreams('IXServicePortIF/checkinDocEnd', {
		sord: sord,
		sordZ: CONST.SORD.mbAll,
		document: {
			docs: [{
				version: '1.0',
				contentType: 'text/plain',
				fileData: { stream: { streamId: 'files[0]' } }
			}]
		},
		unlockZ: CONST.LOCK.NO
	}, files);
	return doc.objId;
}
