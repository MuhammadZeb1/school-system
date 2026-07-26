import SchoolClass from "../models/schoolClass.model.js";

// Create Class
export const createClass = async (req, res) => {
  try {
    const {
      className,
      section,
      academicYear,
      roomNumber,
      capacity,
      description,
    } = req.body;

    const existingClass = await SchoolClass.findOne({
      className,
      section,
      academicYear,
    });

    if (existingClass) {
      return res.status(400).json({
        success: false,
        message: "Class already exists.",
      });
    }

    const schoolClass = await SchoolClass.create({
      className,
      section,
      academicYear,
      roomNumber,
      capacity,
      description,
    });

    res.status(201).json({
      success: true,
      message: "Class created successfully.",
      data: schoolClass,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Classes
export const getAllClasses = async (req, res) => {
  try {
    const classes = await SchoolClass.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: classes.length,
      data: classes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Class
export const getClassById = async (req, res) => {
  try {
    const schoolClass = await SchoolClass.findById(req.params.id);

    if (!schoolClass) {
      return res.status(404).json({
        success: false,
        message: "Class not found.",
      });
    }

    res.status(200).json({
      success: true,
      data: schoolClass,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Class
export const updateClass = async (req, res) => {
  try {
    const schoolClass = await SchoolClass.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!schoolClass) {
      return res.status(404).json({
        success: false,
        message: "Class not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Class updated successfully.",
      data: schoolClass,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Class
export const deleteClass = async (req, res) => {
  try {
    const schoolClass = await SchoolClass.findById(req.params.id);

    if (!schoolClass) {
      return res.status(404).json({
        success: false,
        message: "Class not found.",
      });
    }

    await schoolClass.deleteOne();

    res.status(200).json({
      success: true,
      message: "Class deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};