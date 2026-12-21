/**
 * Creates a user and a group, adds the user to the group, finds the user by name,
 * and deletes both again.
 * The calling user needs administrator rights.
 *
 * @param {string} userName - Name of the new user.
 * @param {string} password - Password of the new user.
 * @param {string} groupName - Name of the new group.
 * @param {string} clientType - UserProductClientType of the new user: DEFAULT, FULL, INTEGRATION, WORKFLOW, RESEARCH, or PORTAL.
 * @returns {Promise<void>}
 */
async function userExample(userName, password, groupName, clientType) {
    var userId = await createUser(userName, password, clientType);
    var groupId;
    try {
        groupId = await createGroup(groupName);
        await addUserToGroup(userId, groupId);

        var users = await findUsers(userName);
        for (var user of users) {
            console.log('Found user:', user.id, user.name, 'groups:', user.groupList,
            'client types:', user.userProductFeatures.allowedClientTypes);
        }
    } finally {
        // Remove the user and the group even if one of the steps failed.
        await deleteUser(userId);
        console.log('Deleted user:', userId);
        if (groupId) {
            await deleteUser(groupId);
            console.log('Deleted group:', groupId);
        }
    }
}

/**
 * Creates a user.
 *
 * @param {string} userName - Name of the new user.
 * @param {string} password - Password of the new user.
 * @param {string} clientType - UserProductClientType: DEFAULT, FULL, INTEGRATION, WORKFLOW, RESEARCH, or PORTAL.
 * @returns {Promise<string>} The ID of the created user as string.
 */
async function createUser(userName, password, clientType) {
    // Initialize a new UserInfo object. It is not stored until checkinUser is called.
    var userInfo = await xhr.restcall('IXServicePortIF/createUser', {});

    userInfo.name = userName;
    userInfo.pwd = password;
    // Use CONST.USER_INFO.TYPE_GROUP to create a group.
    userInfo.type = CONST.USER_INFO.TYPE_USER;

    // Defines the client software the user may use. A value other than DEFAULT consumes
    // a license of this type for the user. The value must not be null; use DEFAULT if unsure.
    // allowedClientTypes is read-only and calculated by the server, including the types inherited from groups.
    userInfo.userProductFeatures = userInfo.userProductFeatures || {};
    userInfo.userProductFeatures.allowedClientType = clientType;

    // WRITE_PASSWORD creates the user and sets the password.
    var id = await xhr.restcall('IXServicePortIF/checkinUser', {
        userInfo: userInfo,
        checkinUsersZ: CONST.CHECKIN_USERS.WRITE_PASSWORD,
        unlockZ: CONST.LOCK.NO
    });

    return String(id);
}

/**
 * Creates a group.
 *
 * @param {string} groupName - Name of the new group.
 * @returns {Promise<string>} The ID of the created group as string.
 */
async function createGroup(groupName) {
    var groupInfo = await xhr.restcall('IXServicePortIF/createUser', {});

    groupInfo.name = groupName;
    groupInfo.type = CONST.USER_INFO.TYPE_GROUP;

    // A group has no password: WRITE instead of WRITE_PASSWORD.
    var id = await xhr.restcall('IXServicePortIF/checkinUser', {
        userInfo: groupInfo,
        checkinUsersZ: CONST.CHECKIN_USERS.WRITE,
        unlockZ: CONST.LOCK.NO
    });

    return String(id);
}

/**
 * Adds a user to a group. The user data is locked while it is modified.
 *
 * @param {string} userId - ID of the user.
 * @param {string} groupId - ID of the group.
 * @returns {Promise<void>}
 */
async function addUserToGroup(userId, groupId) {
    // BY_IDS_RAW returns the data without effective rights, so that groupList
    // contains only the direct groups of the user.
    // The lock prevents concurrent modifications until checkinUser unlocks the data.
    var userInfo = await xhr.restcall('IXServicePortIF/checkoutUser', {
        id: userId,
        checkoutUsersZ: CONST.CHECKOUT_USERS.BY_IDS_RAW,
        lockZ: CONST.LOCK.YES
    });

    userInfo.groupList = userInfo.groupList || [];
    userInfo.groupList.push(Number(groupId));

    // WRITE keeps the password unchanged. unlockZ releases the lock set by checkoutUser.
    await xhr.restcall('IXServicePortIF/checkinUser', {
        userInfo: userInfo,
        checkinUsersZ: CONST.CHECKIN_USERS.WRITE,
        unlockZ: CONST.LOCK.YES
    });
}

/**
 * Finds users by name using a loop to handle pagination.
 *
 * @param {string} namePattern - Name of the users to find. The database wildcards are allowed, e.g. "demo*".
 * @returns {Promise<Array<Object>>} The found UserInfo objects.
 */
async function findUsers(namePattern) {
    var maxPerBatch = 100;
    var users = [];

    var findInfo = {
        name: namePattern,
        // Search for users only. Remove this line to find groups as well.
        onlyUsers: true,
        // Return UserInfo objects in findResult.userInfos instead of lean UserName objects.
        returnUserInfoMap: true
    };
    var findResult = await xhr.restcall('IXServicePortIF/findFirstUsers', {
        findInfo: findInfo,
        max: maxPerBatch
    });

    var searchId = findResult.searchId;
    try {
        var index = 0;
        while (true) {

            // userInfos is a map of user ID to UserInfo.
            var batch = Object.values(findResult.userInfos || {});
            users.push(...batch);

            if (!findResult.moreResults) {
                break;
            }

            // Next index for fetching more results
            index += batch.length;

            findResult = await xhr.restcall('IXServicePortIF/findNextUsers', {
                searchId: searchId,
                idx: index,
                max: maxPerBatch
            });
        }
    } finally {
        // Always close the find operation to release resources.
        await xhr.restcall('IXServicePortIF/findClose', {
            searchId: searchId
        });
    }

    return users;
}

/**
 * Deletes a user or group.
 *
 * @param {string} userId - ID of the user or group.
 * @returns {Promise<void>}
 */
async function deleteUser(userId) {
    await xhr.restcall('IXServicePortIF/deleteUser', {
        id: userId,
        unlockZ: CONST.LOCK.NO
    });
}
