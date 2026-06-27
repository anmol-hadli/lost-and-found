import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['Electronics', 'Bag', 'Bottle', 'Books', 'ID Card', 'Keys', 'Clothing', 'Other'],
      required: true,
    },
    color: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      enum: ['DBMS Lab', 'Food Court', 'MBA Block', 'Mech Block', 'Library'],
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['lost', 'found', 'resolved'],
      required: true,
    },
    imageUrl: {
      type: String,
      default: null,
    },
    // Optional claim flow fields
    claimed: {
      type: Boolean,
      default: false,
    },
    claimedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Item', itemSchema);
