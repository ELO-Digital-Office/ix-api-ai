/**
 * Extracts the Indexserver error code from an error thrown by xhr.restcall.
 *
 * @param {Error} error - Error with a message like "[ELOIX:2002]...".
 * @returns {number|null} The error code or null if the message contains none.
 */
function ixErrorCode(error) {
    var match = /\[ELOIX:(\d+)\]/.exec(error.message || '');
    return match ? Number(match[1]) : null;
}

/**
 * Checks whether OCR is available. An empty OcrInfo object is sufficient for the check.
 * If OCR is not available, the Indexserver rejects the request with UNSUPPORTED_FUNCTION.
 *
 * @returns {Promise<boolean>} True if OCR is available.
 */
async function isOcrAvailable() {
    try {
        await xhr.restcall('IXServicePortIF/processOcr', { ocrInfo: {} });
        return true;
    } catch (error) {
        // Handled intentionally: no stack trace required.
        if (ixErrorCode(error) === CONST.IXEXCEPTION.UNSUPPORTED_FUNCTION) {
            console.log('OCR is not available.');
            return false;
        }
        console.error(error);
        throw error;
    }
}

/**
 * Queries the languages supported by the OCR engine.
 *
 * @returns {Promise<{externalLangs: string[], internalLangs: string[]}>} The language names.
 *   externalLangs[i] is the display name of internalLangs[i].
 *   Pass names from internalLangs to OcrInfoRecognizeFile.recognizeLangs.
 */
async function queryOcrLanguages() {
    var ocrResult = await xhr.restcall('IXServicePortIF/processOcr', {
        ocrInfo: {
            messagesLanguage: CONST.OCR_INFO.MESSAGES_LANGUAGE_ENGLISH,
            queryLanguages: {}
        }
    });

    return ocrResult.queryLanguages;
}

/**
 * Recognizes the text of a file that is sent with the request.
 * The file is sent as multipart/form-data and referenced by a stream ID, as in insert-document.js.
 *
 * @param {File} file - Image or PDF file, e.g. a TIFF.
 * @param {string[]} languages - Names from queryOcrLanguages().internalLangs, e.g. ['German'].
 * @returns {Promise<string>} The recognized text.
 * @throws {Error} If the OCR request fails, e.g. no OCR worker is free (TEMP_PROBLEM) or the timeout expires.
 */
async function recognizeFile(file, languages) {
    var ocrResult = await xhr.restcallWithStreams('IXServicePortIF/processOcr', {
        ocrInfo: {
            recognizeFile: {
                imageData: {
                    contentType: file.type,
                    // Reference the file by the field name used in the FormData object (see restcallWithStreams).
                    stream: { streamId: 'files[0]' }
                },
                recognizeLangs: languages,
                timeoutSeconds: 30,
                outputFormat: CONST.OCR_INFO.TEXT
            }
        }
    }, [file]);

    return ocrResult.recognizeFile.text;
}

/**
 * Recognizes the text of a document that is stored in the repository.
 *
 * @param {string} objId - ID of the Sord object of the document.
 * @param {string[]} languages - Names from queryOcrLanguages().internalLangs, e.g. ['German'].
 * @returns {Promise<string>} The recognized text.
 * @throws {Error} If the OCR request fails, e.g. the document does not exist or has no access rights.
 */
async function recognizeArchiveDocument(objId, languages) {
    var ocrResult = await xhr.restcall('IXServicePortIF/processOcr', {
        ocrInfo: {
            recognizeFile: {
                // Either imageData or objId is set.
                objId: objId,
                // 0 is the first page. Use CONST.OCR_INFO.ALL_PAGES to analyze all pages.
                pageNo: 0,
                recognizeLangs: languages,
                timeoutSeconds: 30,
                outputFormat: CONST.OCR_INFO.TEXT
            }
        }
    });

    return ocrResult.recognizeFile.text;
}

/**
 * Runs the OCR operations one after the other.
 *
 * @param {File} file - Image file to be analyzed, e.g. selected in an input element.
 * @param {string} objId - ID of a document in the repository to be analyzed.
 * @returns {Promise<void>}
 */
async function ocrExample(file, objId) {
    if (!await isOcrAvailable()) {
        return;
    }

    var languages = await queryOcrLanguages();
    for (var i = 0; i < languages.internalLangs.length; i++) {
        console.log('Language:', languages.internalLangs[i], '(' + languages.externalLangs[i] + ')');
    }

    var text = await recognizeFile(file, ['German']);
    console.log('Text of the file:', text.trim());

    var archiveText = await recognizeArchiveDocument(objId, ['German']);
    console.log('Text of the archive document:', archiveText.trim());
}
