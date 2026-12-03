const adminAccessTypes = ['admin', 'stewardship'];

module.exports = {
  friendlyName: 'Create memberships',

  description: 'Create a member record',

  inputs: {
    officialName: {
      type: 'string',
      required: true,
    },
    userId: {
      type: 'string',
      required: true,
    },
    classAttendance: {
      type: 'json',
    },
    recognitionDate: {
      type: 'string',
    },
    recommitmentDate: {
      type: 'string',
    },
  },

  exits: {
    success: {
      description: 'Membership record created successfully',
    },
    forbidden: {
      statusCode: 403,
      description: 'Not allowed to create a membership record for this user',
    },
  },

  fn: async function (
    {
      officialName,
      userId,
      classAttendance,
      recognitionDate,
      recommitmentDate,
    },
    exits
  ) {
    const isAdmin = adminAccessTypes.includes(this.req.user.accessType);
    if (!isAdmin && userId !== this.req.user.id) {
      sails.log.warn(
        `create-membership forbidden: ${this.req.user.id} -> ${userId}`
      );
      return exits.forbidden();
    }

    try {
      const values = {
        officialName,
        classAttendance,
        recognitionDate,
        recommitmentDate,
      };

      // userId is unique, so a retry after a signup that failed halfway must
      // update the existing record.
      let membership = await Membership.updateOne({ userId }).set(values);
      if (!membership) {
        membership = await Membership.create({ userId, ...values }).fetch();
      }

      // update user if member
      if (membership.recognitionDate) {
        await User.updateOne({ id: userId, isDeleted: false }).set({
          isMember: true,
        });
      }

      return exits.success(membership);
    } catch (err) {
      sails.log.error(err);
      return exits.error(err);
    }
  },
};
