const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  class: { type: Number, min: 6, max: 12, required: true },
  subject: { type: String, required: true },
  chapterName: { type: String, required: true },
  youtubeVideoId: { type: String, required: true },
  channelName: { type: String, required: true },
  durationMinutes: Number,
  description: String,
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

videoSchema.index({ class: 1, subject: 1 });
videoSchema.index({ youtubeVideoId: 1 });

module.exports = mongoose.model('VideoTutorial', videoSchema);

