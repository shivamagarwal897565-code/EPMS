const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true
    },

    title: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    assignedEmployee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    startDate: Date,

    endDate: Date,

    status: {
      type: String,
      enum: [
        "Pending",
        "Completed"
      ],
      default: "Pending"
    }
  },
  {
    timestamps: true
  }
);

projectSchema.index({
  organization: 1
});

projectSchema.index({
  organization: 1,
  assignedEmployee: 1
});

module.exports = mongoose.model(
  "Project",
  projectSchema
);