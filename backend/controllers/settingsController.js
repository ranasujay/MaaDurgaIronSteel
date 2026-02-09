const Settings = require('../models/Settings');

/**
 * @desc    Get settings
 * @route   GET /api/settings
 * @access  Public
 */
exports.getSettings = async (_req, res, next) => {
  try {
    let settings = await Settings.findOne();
    
    // Create default if doesn't exist
    if (!settings) {
      settings = await Settings.create({});
    }

    res.json({ success: true, settings });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update settings
 * @route   PUT /api/settings
 * @access  Private/Admin
 */
exports.updateSettings = async (req, res, next) => {
  try {
    const { phone1, phone2, whatsapp, email, address, workingHours } = req.body;

    let settings = await Settings.findOne();

    if (!settings) {
      settings = await Settings.create({ phone1, phone2, whatsapp, email, address, workingHours });
    } else {
      settings = await Settings.findOneAndUpdate(
        {},
        { phone1, phone2, whatsapp, email, address, workingHours },
        { new: true, runValidators: true }
      );
    }

    res.json({ success: true, settings });
  } catch (error) {
    next(error);
  }
};
