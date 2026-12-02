const adminAccessTypes = ['admin', 'stewardship'];

module.exports = {
  friendlyName: 'Create baptisms',

  description: 'Create a baptism record',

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
    baptismDate: {
      type: 'string',
    },
    baptismPlace: {
      type: 'string',
    },
  },

  exits: {
    success: {
      description: 'Baptism record created successfully',
    },
    forbidden: {
      statusCode: 403,
      description: 'Not allowed to create a baptism record for this user',
    },
  },

  fn: async function (
    { officialName, userId, classAttendance, baptismDate, baptismPlace },
    exits
  ) {
    const isAdmin = adminAccessTypes.includes(this.req.user.accessType);
    if (!isAdmin && userId !== this.req.user.id) {
      sails.log.warn(
        `create-baptism forbidden: ${this.req.user.id} -> ${userId}`
      );
      return exits.forbidden();
    }

    try {
      const newBaptism = await Baptism.create({
        officialName,
        userId,
        classAttendance,
        baptismDate,
        baptismPlace,
      }).fetch();

      // update user if baptised
      if (baptismDate) {
        await User.updateOne({ id: userId, isDeleted: false }).set({
          isBaptised: true,
        });
      }

      return exits.success(newBaptism);
    } catch (err) {
      sails.log.error(err);
      return exits.error(err);
    }
  },
};
