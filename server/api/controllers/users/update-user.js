/* eslint-disable linebreak-style */
const adminAccessTypes = ['admin', 'stewardship'];
const selfEditableFields = [
  'fullName',
  'phoneNumber',
  'birthday',
  'countryOfOrigin',
  'address',
  'campus',
  'lifestage',
  'lifeGroup',
  'ministryTeam',
  'hasFilledProfileForm',
];

module.exports = {
  friendlyName: 'Update users',

  description: 'Update users',

  inputs: {
    params: {
      required: false,
      type: 'json',
    },
  },

  exits: {
    success: {
      description: 'User account updated successfully',
    },
    invalid: {
      description: 'Failed to update user account',
    },

    missingRequiredFields: {
      statusCode: 409,
      description: 'Please fill in the required fields.',
    },

    invalidUserId: {
      statusCode: 409,
      description: 'The userId is invalid',
    },

    forbidden: {
      statusCode: 403,
      description: 'Not allowed to update this user',
    },
  },

  fn: async function ({ params }, exits) {
    const modelName = 'user';
    const { id: userId, ...toUpdate } = params;
    if (userId) {
      const isAdmin = adminAccessTypes.includes(this.req.user.accessType);
      if (!isAdmin && userId !== this.req.user.id) {
        sails.log.warn(
          `update-user forbidden: ${this.req.user.id} -> ${userId}`
        );
        return exits.forbidden();
      }

      // Only the baptism and membership endpoints may change these flags
      delete toUpdate.isBaptised;
      delete toUpdate.isMember;

      if (!isAdmin) {
        for (const key of Object.keys(toUpdate)) {
          if (!selfEditableFields.includes(key)) {
            delete toUpdate[key];
          }
        }
      }

      try {
        const data = await User.updateOne({
          _id: userId,
          isDeleted: false,
        }).set(toUpdate);
        if (data) {
          let existing;

          // No .fetch() - updateOne() already returns the affected record.
          existing = await LastUpdated.updateOne({ modelName: modelName }).set({
            lastUpdatedBy: this.req.user.fullName
          });

          if (!existing) {
            existing = await LastUpdated.create({
              modelName: modelName,
              lastUpdatedBy: this.req.user.fullName
            }).fetch();
            if (!existing) {
              return exits.invalid();
            }
          }
          return exits.success(data);
        }
        return exits.invalid();
      } catch (err) {
        sails.log.error(err);
        return exits.error(err);
      }
    }
    sails.log.error('missingRequiredFields');
    return exits.invalid();
  },
};
