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
      const newMembership = await Membership.create({
        officialName,
        userId,
        classAttendance,
        recognitionDate,
        recommitmentDate,
      }).fetch();

      // update user if member
      if (recognitionDate) {
        await User.updateOne({ id: userId, isDeleted: false }).set({
          isMember: true,
        });
      }

      return exits.success(newMembership);
    } catch (err) {
      sails.log.error(err);
      return exits.error(err);
    }
  },
};
