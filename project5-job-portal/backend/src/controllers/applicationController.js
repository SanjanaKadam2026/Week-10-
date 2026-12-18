import prisma from "../config/db.js";

// Get all applications
export const getApplications = async (req, res) => {
  try {
    const applications = await prisma.jobApplication.findMany({
      where: {
        userId: req.user.id,
      },
      orderBy: {
        appliedDate: "desc",
      },
    });

    res.status(200).json(applications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch applications" });
  }
};

// Create application
export const createApplication = async (req, res) => {
  try {
    const { company, position, status } = req.body;

    if (!company || !position) {
      return res.status(400).json({
        message: "Company and position are required",
      });
    }

    const application = await prisma.jobApplication.create({
      data: {
        company,
        position,
        status: status || "Applied",
        userId: req.user.id,
      },
    });

    res.status(201).json({
      message: "Application created successfully",
      application,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create application" });
  }
};

// Update application
export const updateApplication = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { company, position, status } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid application ID" });
    }

    const existingApplication = await prisma.jobApplication.findFirst({
      where: {
        id,
        userId: req.user.id,
      },
    });

    if (!existingApplication) {
      return res.status(404).json({ message: "Application not found" });
    }

    const updatedApplication = await prisma.jobApplication.update({
      where: { id },
      data: {
        ...(company !== undefined && { company }),
        ...(position !== undefined && { position }),
        ...(status !== undefined && { status }),
      },
    });

    res.status(200).json({
      message: "Application updated successfully",
      application: updatedApplication,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update application" });
  }
};

// Delete application
export const deleteApplication = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid application ID" });
    }

    const existingApplication = await prisma.jobApplication.findFirst({
      where: {
        id,
        userId: req.user.id,
      },
    });

    if (!existingApplication) {
      return res.status(404).json({ message: "Application not found" });
    }

    await prisma.jobApplication.delete({
      where: { id },
    });

    res.status(200).json({ message: "Application deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete application" });
  }
};