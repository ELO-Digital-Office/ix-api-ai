/**
 * Uploads a file into the initdata directory, lists the directory to find the file,
 * and deletes the file again.
 * The calling user needs administrator rights.
 *
 * @param {string} fileName - Name of the file in the initdata directory.
 * @param {Blob|string} content - Content of the file. It must not be empty.
 * @returns {Promise<void>}
 */
async function configFileExample(fileName, content) {
    var path = CONST.CONFIG_FILE.INIT_DATA + '/' + fileName;

    await uploadConfigFile(path, content);
    try {
        var configFiles = await findConfigFiles(CONST.CONFIG_FILE.INIT_DATA + '/*');
        console.log('Files in initdata:', configFiles.map(configFile => configFile.name));

        var found = configFiles.find(configFile => configFile.name === fileName);
        console.log(found ? 'Found file: ' + found.name : 'File not found: ' + fileName);
    } finally {
        // Remove the file even if the search failed.
        await deleteConfigFile(path);
        console.log('Deleted file:', path);
    }
}

/**
 * Uploads a file into a server side configuration directory in three steps:
 * checkinConfigFilesBegin returns an upload URL, the content is sent to this URL,
 * and checkinConfigFilesEnd finishes the check-in.
 *
 * @param {string} path - Destination directory and file name, e.g. "initdata/file1.txt".
 * @param {Blob|string} content - Content of the file. It must not be empty.
 * @returns {Promise<void>}
 */
async function uploadConfigFile(path, content) {
    var configFiles = await xhr.restcall('IXServicePortIF/checkinConfigFilesBegin', {
        names: [path]
    });

    var configFile = configFiles[0];
    // The upload response must be passed back to the Indexserver in checkinConfigFilesEnd.
    configFile.uploadResult = await xhr.uploadToUrl(configFile.url, content);

    await xhr.restcall('IXServicePortIF/checkinConfigFilesEnd', {
        configFiles: [configFile],
        unlockZ: CONST.LOCK.NO
    });
}

/**
 * Finds configuration files using a loop to handle pagination.
 *
 * @param {string} name - Directory and file name. The wildcard * can replace the file name, e.g. "initdata/*".
 * @returns {Promise<Array<Object>>} The found ConfigFile objects without file content.
 */
async function findConfigFiles(name) {
    var maxPerBatch = 100;
    var found = [];

    var findResult = await xhr.restcall('IXServicePortIF/findFirstConfigFiles', {
        findInfo: { names: [name] },
        max: maxPerBatch,
        // Do not transfer the file content.
        configFileZ: CONST.CONFIG_FILE.mbNoFileData
    });

    var searchId = findResult.searchId;
    try {
        var index = 0;
        while (true) {
            var batch = findResult.configFiles || [];
            found.push(...batch);

            if (!findResult.moreResults) {
                break;
            }

            // Next index for fetching more results
            index += batch.length;

            findResult = await xhr.restcall('IXServicePortIF/findNextConfigFiles', {
                searchId: searchId,
                idx: index,
                max: maxPerBatch,
                configFileZ: CONST.CONFIG_FILE.mbNoFileData
            });
        }
    } finally {
        // Always close the find operation to release resources.
        await xhr.restcall('IXServicePortIF/findClose', {
            searchId: searchId
        });
    }

    return found;
}

/**
 * Deletes a configuration file.
 *
 * @param {string} path - Directory and file name, e.g. "initdata/file1.txt".
 * @returns {Promise<void>}
 */
async function deleteConfigFile(path) {
    await xhr.restcall('IXServicePortIF/deleteConfigFiles', {
        names: [path],
        unlockZ: CONST.LOCK.NO
    });
}
